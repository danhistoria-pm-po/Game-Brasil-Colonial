import { soundFX } from './audio';
import { CHAPTERS, WORLD_H, WORLD_W } from './data';
import { ColonialWorldRenderer, getMinimapBounds } from './renderer';
import type {
  AmbientCreature,
  ChapterId,
  Direction,
  FloatingText,
  MissionId,
  Particle,
  ScreenMode,
} from './types';

export interface EngineCallbacks {
  onNearbyChange: (missionId: MissionId | null) => void;
  onInteractRequest: (missionId: MissionId) => void;
  onPositionRest: (x: number, y: number) => void;
}

const PARTICLE_POOL_SIZE = 120;

export class ColonialVillageEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private renderer: ColonialWorldRenderer;
  private callbacks: EngineCallbacks;

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private elapsed = 0;
  private smokeTimer = 0;
  private dustTimer = 0;

  // Game mode, active chapter & interaction locks
  private chapter: ChapterId = 'cap1';
  private screenMode: ScreenMode = 'TITLE';
  private modalOpen = false;
  private completedMissions = new Set<MissionId>();

  // Player physical state
  private playerX: number;
  private playerY: number;
  private readonly playerRadius = 13;
  private readonly playerSpeed = 235;
  private playerFacing: Direction = 'down';
  private playerMoving = false;
  private walkTimer = 0;

  // Camera
  private cameraX = 0;
  private cameraY = 0;
  private zoom = 1;
  private viewW = 900;
  private viewH = 600;
  private cssW = 900;
  private cssH = 600;

  // Separated held inputs vs edge-triggered pointer walk target
  private heldKeys = new Set<string>();
  private touchDir: Direction | null = null;
  private walkTarget: { x: number; y: number; alpha: number; missionId?: MissionId } | null = null;
  private nearbyMissionId: MissionId | null = null;
  private minimapCollapsed = false;

  // Pooled particles & ambient creatures
  private particles: Particle[] = [];
  private floatingTexts: FloatingText[] = [];
  private creatures: AmbientCreature[] = [];

  constructor(
    canvas: HTMLCanvasElement,
    initialChapter: ChapterId,
    initialX: number,
    initialY: number,
    completed: MissionId[],
    callbacks: EngineCallbacks
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D canvas context');
    }
    this.ctx = ctx;
    this.renderer = new ColonialWorldRenderer();
    this.callbacks = callbacks;

    this.chapter = initialChapter;
    this.playerX = initialX;
    this.playerY = initialY;
    this.completedMissions = new Set(completed);

    for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        size: 3,
        color: '#ffffff',
        kind: 'dust',
      });
    }

    this.initAmbientCreatures();
    this.resize();
    this.snapCameraToPlayer();

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
  }

  private initAmbientCreatures(): void {
    this.creatures = [
      { x: 960, y: 740, vx: -22, vy: -8, phase: 0.2, kind: 'bird', color: '#fff8e8' },
      { x: 1120, y: 690, vx: -18, vy: -12, phase: 2.1, kind: 'bird', color: '#fff8e8' },
      { x: 320, y: 510, vx: 16, vy: 9, phase: 0.7, kind: 'butterfly', color: '#f5c857' },
      { x: 640, y: 380, vx: -14, vy: 11, phase: 1.9, kind: 'butterfly', color: '#e8a84a' },
      { x: 250, y: 620, vx: 12, vy: -10, phase: 3.3, kind: 'butterfly', color: '#8ad4a5' },
    ];
  }

  start(): void {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleBlur);
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
  }

  setChapter(chapter: ChapterId, playerX: number, playerY: number, completed: MissionId[]): void {
    this.chapter = chapter;
    this.playerX = playerX;
    this.playerY = playerY;
    this.playerFacing = 'down';
    this.completedMissions = new Set(completed);
    this.walkTarget = null;
    this.heldKeys.clear();
    this.touchDir = null;
    this.nearbyMissionId = null;
    this.callbacks.onNearbyChange(null);

    // Clear active particles/popups from previous chapter
    for (const p of this.particles) p.active = false;
    this.floatingTexts.length = 0;

    this.snapCameraToPlayer();
    if (this.screenMode === 'PLAYING') {
      this.evaluateNearbyMission();
    }
  }

  setScreenMode(mode: ScreenMode): void {
    this.screenMode = mode;
    this.walkTarget = null;
    this.heldKeys.clear();
    this.touchDir = null;
    if (mode === 'PLAYING') {
      this.resize();
      this.snapCameraToPlayer();
      this.evaluateNearbyMission();
    }
  }

  setModalOpen(open: boolean): void {
    this.modalOpen = open;
    if (open) {
      this.heldKeys.clear();
      this.touchDir = null;
      this.walkTarget = null;
    }
  }

  setCompletedMissions(ids: MissionId[]): void {
    this.completedMissions = new Set(ids);
  }

  setTouchDirection(dir: Direction | null): void {
    this.touchDir = dir;
    if (dir !== null) {
      this.walkTarget = null;
    }
  }

  teleportPlayer(x: number, y: number): void {
    this.playerX = x;
    this.playerY = y;
    this.playerFacing = 'down';
    this.walkTarget = null;
    this.snapCameraToPlayer();
    this.evaluateNearbyMission();
  }

  triggerNearbyInteract(): void {
    if (this.screenMode !== 'PLAYING' || this.modalOpen) return;
    if (this.nearbyMissionId) {
      this.callbacks.onInteractRequest(this.nearbyMissionId);
    }
  }

  celebrateMission(missionId: MissionId, pointsEarned: number): void {
    const missions = CHAPTERS[this.chapter].missions;
    const m = missions.find((item) => item.id === missionId);
    if (!m) return;

    const colors = ['#f5c857', '#ffea9f', '#66c997', '#ffffff'];
    for (let i = 0; i < 28; i++) {
      const ang = (Math.PI * 2 * i) / 28 + Math.random() * 0.25;
      const spd = 45 + Math.random() * 85;
      this.spawnParticle({
        x: m.npc.x,
        y: m.npc.y - 16,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 24,
        maxLife: 0.75 + Math.random() * 0.45,
        size: 4 + Math.random() * 3,
        color: colors[i % colors.length],
        kind: 'sparkle',
      });
    }

    this.floatingTexts.push({
      x: m.npc.x,
      y: m.npc.y - 44,
      text: `+${pointsEarned} pts`,
      color: '#f5c857',
      life: 1.5,
      maxLife: 1.5,
    });
  }

  private resize(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(240, Math.floor(rect.height));

    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let zoom = 1.0;
    if (w < 640) {
      const t = Math.max(0, Math.min(1, (w - 320) / 320));
      zoom = 0.72 + t * 0.08;
    } else if (w < 850) {
      const t = (w - 640) / 210;
      zoom = 0.86 + t * 0.14;
    } else {
      zoom = 1.0;
    }

    if (h < 460) {
      zoom = Math.min(zoom, 0.78);
    }

    this.zoom = zoom;
    this.cssW = w;
    this.cssH = h;
    this.viewW = w / zoom;
    this.viewH = h / zoom;
  }

  private getTopCameraPadding(): number {
    return Math.round(78 / this.zoom);
  }

  private snapCameraToPlayer(): void {
    const targetX = this.playerX - this.viewW / 2;
    const targetY = this.playerY - this.viewH / 2;
    this.cameraX = this.clampCameraX(targetX);
    this.cameraY = this.clampCameraY(targetY, this.screenMode === 'PLAYING');
  }

  private clampCameraX(target: number): number {
    if (this.viewW >= WORLD_W) {
      return (WORLD_W - this.viewW) / 2;
    }
    return Math.max(0, Math.min(WORLD_W - this.viewW, target));
  }

  private clampCameraY(target: number, includeHudTopPad: boolean): number {
    const topPad = includeHudTopPad ? this.getTopCameraPadding() : 0;
    const minY = -topPad;
    const maxY = WORLD_H - this.viewH;
    if (this.viewH >= WORLD_H + topPad) {
      return minY + (WORLD_H + topPad - this.viewH) / 2;
    }
    return Math.max(minY, Math.min(maxY, target));
  }

  private handleResize = (): void => {
    this.resize();
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    const key = e.key.toLowerCase();
    if (this.screenMode !== 'PLAYING' || this.modalOpen) return;

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      e.preventDefault();
    }

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
      this.walkTarget = null;
      this.heldKeys.add(key);
    }

    if (!e.repeat && (key === ' ' || key === 'enter' || key === 'e')) {
      if (this.nearbyMissionId) {
        this.callbacks.onInteractRequest(this.nearbyMissionId);
      }
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.heldKeys.delete(e.key.toLowerCase());
  };

  private handleBlur = (): void => {
    this.heldKeys.clear();
    this.touchDir = null;
  };

  private handlePointerDown = (e: PointerEvent): void => {
    if (this.screenMode !== 'PLAYING' || this.modalOpen) return;

    const rect = this.canvas.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    // Tap inside minimap toggles collapse/expand without moving player
    const mm = getMinimapBounds(this.cssW, this.minimapCollapsed);
    const pad = 6;
    if (
      localX >= mm.x - pad &&
      localX <= mm.x + mm.w + pad &&
      localY >= mm.y - pad &&
      localY <= mm.y + mm.h + pad
    ) {
      this.minimapCollapsed = !this.minimapCollapsed;
      soundFX.playClick();
      return;
    }

    const wx = localX / this.zoom + this.cameraX;
    const wy = localY / this.zoom + this.cameraY;
    const missions = CHAPTERS[this.chapter].missions;

    for (const m of missions) {
      const clickedNpc = Math.hypot(wx - m.npc.x, wy - m.npc.y) < 42;
      const clickedDoor = Math.hypot(wx - m.doorX, wy - m.doorY) < 54;
      if (clickedNpc || clickedDoor) {
        const playerDist = Math.min(
          Math.hypot(this.playerX - m.npc.x, this.playerY - m.npc.y),
          Math.hypot(this.playerX - m.doorX, this.playerY - m.doorY)
        );
        if (playerDist < 84) {
          this.callbacks.onInteractRequest(m.id);
          return;
        }
        this.walkTarget = { x: m.doorX, y: m.doorY + 28, alpha: 1, missionId: m.id };
        return;
      }
    }

    this.walkTarget = {
      x: Math.max(96, Math.min(WORLD_W - 96, wx)),
      y: Math.max(106, Math.min(WORLD_H - 96, wy)),
      alpha: 1,
    };
  };

  private collides(nx: number, ny: number): boolean {
    const r = this.playerRadius;
    if (nx - r < 0 || nx + r > WORLD_W || ny - r < 0 || ny + r > WORLD_H) return true;
    const obstacles = CHAPTERS[this.chapter].obstacles;
    for (const ob of obstacles) {
      const cx = Math.max(ob.x, Math.min(nx, ob.x + ob.w));
      const cy = Math.max(ob.y, Math.min(ny, ob.y + ob.h));
      const dx = nx - cx;
      const dy = ny - cy;
      if (dx * dx + dy * dy < r * r) return true;
    }
    return false;
  }

  private tick = (now: number): void => {
    const rawDt = (now - this.lastTimestamp) / 1000;
    const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
    this.lastTimestamp = now;
    this.elapsed += dt;

    this.updateAmbientEffects(dt);

    if (this.screenMode === 'PLAYING') {
      this.updatePlayer(dt);
      this.updateFollowCamera(dt);
    } else {
      this.updateTitlePanCamera();
    }

    this.renderer.render(this.ctx, {
      chapter: this.chapter,
      time: this.elapsed,
      cameraX: this.cameraX,
      cameraY: this.cameraY,
      zoom: this.zoom,
      cssW: this.cssW,
      cssH: this.cssH,
      playerX: this.playerX,
      playerY: this.playerY,
      playerFacing: this.playerFacing,
      playerMoving: this.playerMoving,
      walkTimer: this.walkTimer,
      completedMissions: this.completedMissions,
      nearbyMissionId: this.nearbyMissionId,
      walkTarget: this.walkTarget,
      particles: this.particles,
      floatingTexts: this.floatingTexts,
      creatures: this.creatures,
      showGameplayOverlays: this.screenMode === 'PLAYING',
      minimapCollapsed: this.minimapCollapsed,
    });

    this.rafId = requestAnimationFrame(this.tick);
  };

  private updateTitlePanCamera(): void {
    const cx = WORLD_W * 0.52 + Math.cos(this.elapsed * 0.16) * 210;
    const cy = WORLD_H * 0.48 + Math.sin(this.elapsed * 0.12) * 145;
    this.cameraX = this.clampCameraX(cx - this.viewW / 2);
    this.cameraY = this.clampCameraY(cy - this.viewH / 2, false);
  }

  private updateFollowCamera(dt: number): void {
    const targetX = this.clampCameraX(this.playerX - this.viewW / 2);
    const targetY = this.clampCameraY(this.playerY - this.viewH / 2, true);
    const lerp = 1 - Math.exp(-8.5 * dt);
    this.cameraX += (targetX - this.cameraX) * lerp;
    this.cameraY += (targetY - this.cameraY) * lerp;
  }

  private updatePlayer(dt: number): void {
    if (this.modalOpen) {
      this.playerMoving = false;
      return;
    }

    let vx = 0;
    let vy = 0;

    if (this.heldKeys.has('arrowup') || this.heldKeys.has('w') || this.touchDir === 'up') vy -= 1;
    if (this.heldKeys.has('arrowdown') || this.heldKeys.has('s') || this.touchDir === 'down') vy += 1;
    if (this.heldKeys.has('arrowleft') || this.heldKeys.has('a') || this.touchDir === 'left') vx -= 1;
    if (this.heldKeys.has('arrowright') || this.heldKeys.has('d') || this.touchDir === 'right') vx += 1;

    if (vx === 0 && vy === 0 && this.walkTarget) {
      const dx = this.walkTarget.x - this.playerX;
      const dy = this.walkTarget.y - this.playerY;
      const dist = Math.hypot(dx, dy);
      this.walkTarget.alpha = Math.max(0.25, this.walkTarget.alpha - dt * 0.8);

      if (dist < 10) {
        const targetMission = this.walkTarget.missionId;
        this.walkTarget = null;
        if (targetMission) {
          this.callbacks.onInteractRequest(targetMission);
        }
      } else {
        vx = dx / dist;
        vy = dy / dist;
      }
    }

    if (vx !== 0 || vy !== 0) {
      const len = Math.hypot(vx, vy);
      vx /= len;
      vy /= len;

      if (Math.abs(vx) > Math.abs(vy)) {
        this.playerFacing = vx > 0 ? 'right' : 'left';
      } else {
        this.playerFacing = vy > 0 ? 'down' : 'up';
      }

      const prevX = this.playerX;
      const prevY = this.playerY;

      const nextX = this.playerX + vx * this.playerSpeed * dt;
      if (!this.collides(nextX, this.playerY)) {
        this.playerX = nextX;
      }

      const nextY = this.playerY + vy * this.playerSpeed * dt;
      if (!this.collides(this.playerX, nextY)) {
        this.playerY = nextY;
      }

      const moved = Math.hypot(this.playerX - prevX, this.playerY - prevY);
      if (this.walkTarget && moved < 0.4) {
        this.walkTarget = null;
      }

      this.playerMoving = moved > 0.2;
      if (this.playerMoving) {
        this.walkTimer += dt * 10.5;
        const onStone =
          this.chapter === 'cap1'
            ? this.playerX > 518 && this.playerX < 762 && this.playerY > 342 && this.playerY < 492
            : this.chapter === 'cap2'
              ? (this.playerY > 438 && this.playerY < 512) ||
                (this.playerX > 870 && (this.playerY > 560 || this.playerY < 320))
              : this.chapter === 'cap3'
                ? this.playerX > 468
                : true;
        soundFX.playFootstep(onStone);

        this.dustTimer += dt;
        if (this.dustTimer > 0.14) {
          this.dustTimer = 0;
          this.spawnParticle({
            x: this.playerX + (Math.random() - 0.5) * 6,
            y: this.playerY + 11,
            vx: -vx * 12 + (Math.random() - 0.5) * 8,
            vy: -vy * 12 - 4,
            maxLife: 0.42,
            size: 3.2,
            color: onStone ? 'rgba(216, 206, 186, 0.52)' : 'rgba(206, 166, 108, 0.55)',
            kind: 'dust',
          });
        }
      }
    } else {
      if (this.playerMoving) {
        this.callbacks.onPositionRest(Math.round(this.playerX), Math.round(this.playerY));
      }
      this.playerMoving = false;
    }

    this.evaluateNearbyMission();
  }

  private evaluateNearbyMission(): void {
    let closestId: MissionId | null = null;
    let bestDist = Infinity;
    const missions = CHAPTERS[this.chapter].missions;

    for (const m of missions) {
      const dDoor = Math.hypot(this.playerX - m.doorX, this.playerY - m.doorY);
      const dNpc = Math.hypot(this.playerX - m.npc.x, this.playerY - m.npc.y);
      const d = Math.min(dDoor, dNpc);
      if (d < 74 && d < bestDist) {
        bestDist = d;
        closestId = m.id;
      }
    }

    if (closestId !== this.nearbyMissionId) {
      this.nearbyMissionId = closestId;
      this.callbacks.onNearbyChange(closestId);
    }
  }

  private updateAmbientEffects(dt: number): void {
    // Furnace chimney smoke (Engenho in Cap 1, Casa de Fundição in Cap 3 & Cap 4) & campfire smoke in Cap 2
    if (
      this.chapter === 'cap1' ||
      this.chapter === 'cap2' ||
      this.chapter === 'cap3' ||
      this.chapter === 'cap4'
    ) {
      this.smokeTimer += dt;
      if (this.smokeTimer > 0.36) {
        this.smokeTimer = 0;
        const missions = CHAPTERS[this.chapter].missions;
        if (this.chapter === 'cap2') {
          const campSite = missions[2]; // Acampamento Sertanista campfire
          this.spawnParticle({
            x: campSite.x + campSite.w * 0.5 + (Math.random() - 0.5) * 4,
            y: campSite.y + campSite.h - 24,
            vx: -4 + (Math.random() - 0.5) * 6,
            vy: -18 - Math.random() * 8,
            maxLife: 1.35,
            size: 4 + Math.random() * 2,
            color: 'rgba(235, 224, 206, 0.38)',
            kind: 'smoke',
          });
        } else {
          // Engenho (cap1: idx 1), Casa de Fundição (cap3: idx 1), Vila Rica Foundry (cap4: idx 3)
          const chimneySite = this.chapter === 'cap4' ? missions[3] : missions[1];
          this.spawnParticle({
            x: chimneySite.x + 34 + (Math.random() - 0.5) * 4,
            y: chimneySite.y - 24,
            vx: -8 - Math.random() * 8,
            vy: -20 - Math.random() * 10,
            maxLife: 1.5,
            size: 5 + Math.random() * 2.5,
            color:
              this.chapter === 'cap3' || this.chapter === 'cap4'
                ? 'rgba(232, 224, 214, 0.48)'
                : 'rgba(244, 236, 224, 0.42)',
            kind: 'smoke',
          });
        }
      }
    }

    for (const p of this.particles) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'sparkle') {
        p.vy += 90 * dt;
      }
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 28 * dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }

    for (const cr of this.creatures) {
      if (cr.kind === 'butterfly') {
        cr.x += (cr.vx + Math.sin(this.elapsed * 2 + cr.phase) * 14) * dt;
        cr.y += (cr.vy + Math.cos(this.elapsed * 2.3 + cr.phase) * 12) * dt;
        if (cr.x < 130 || cr.x > 1050) cr.vx *= -1;
        if (cr.y < 140 || cr.y > 700) cr.vy *= -1;
      } else {
        cr.x += cr.vx * dt;
        cr.y += cr.vy * dt;
        if (cr.x < -40 || cr.y < -40) {
          cr.x = WORLD_W + 30;
          cr.y = 580 + Math.random() * 240;
        }
      }
    }
  }

  private spawnParticle(opts: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    maxLife: number;
    size: number;
    color: string;
    kind: Particle['kind'];
  }): void {
    const slot = this.particles.find((p) => !p.active);
    if (!slot) return;
    slot.active = true;
    slot.x = opts.x;
    slot.y = opts.y;
    slot.vx = opts.vx;
    slot.vy = opts.vy;
    slot.life = opts.maxLife;
    slot.maxLife = opts.maxLife;
    slot.size = opts.size;
    slot.color = opts.color;
    slot.kind = opts.kind;
  }
}
