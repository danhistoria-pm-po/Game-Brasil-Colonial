import {
  CAP2_FOUNTAIN,
  CAP2_LANTERNS,
  CAP2_MISSIONS,
  CAP2_RIVER,
  CAP2_ROCKS,
  CAP2_SHRUBS,
  CAP3_FOUNTAIN,
  CAP3_LANTERNS,
  CAP3_MISSIONS,
  CAP3_PALMS,
  CHAPTERS,
  EXPANSAO_LANTERNS,
  EXPANSAO_MISSIONS,
  EXPANSAO_RIVER,
  EXPANSAO_TREES,
  FOUNTAIN,
  LANTERNS,
  MISSIONS,
  REVOLTAS_CANAL,
  REVOLTAS_FOUNTAIN,
  REVOLTAS_LANTERNS,
  REVOLTAS_MISSIONS,
  REVOLTAS_TREES,
  TREES,
  WORLD_H,
  WORLD_W,
} from './data';
import type {
  AmbientCreature,
  ChapterId,
  Direction,
  FloatingText,
  HistoricalMission,
  MissionId,
  Particle,
} from './types';

export interface RenderState {
  chapter: ChapterId;
  time: number;
  cameraX: number;
  cameraY: number;
  zoom: number;
  cssW: number;
  cssH: number;
  playerX: number;
  playerY: number;
  playerFacing: Direction;
  playerMoving: boolean;
  walkTimer: number;
  completedMissions: Set<MissionId>;
  nearbyMissionId: MissionId | null;
  walkTarget: { x: number; y: number; alpha: number } | null;
  particles: Particle[];
  floatingTexts: FloatingText[];
  creatures: AmbientCreature[];
  showGameplayOverlays: boolean;
  minimapCollapsed: boolean;
}

export interface MinimapBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function getMinimapBounds(cssW: number, collapsed: boolean): MinimapBounds {
  const isNarrow = cssW < 640;
  if (collapsed) {
    const w = isNarrow ? 64 : 74;
    const h = isNarrow ? 26 : 28;
    const margin = isNarrow ? 10 : 14;
    return {
      x: cssW - w - margin,
      y: isNarrow ? 58 : 66,
      w,
      h,
    };
  }
  const w = isNarrow ? 95 : 144;
  const h = isNarrow ? 65 : 98;
  const margin = isNarrow ? 10 : 14;
  return {
    x: cssW - w - margin,
    y: isNarrow ? 58 : 66,
    w,
    h,
  };
}

export class ColonialWorldRenderer {
  private terrainCap1: HTMLCanvasElement;
  private terrainExpansao: HTMLCanvasElement;
  private terrainCap2: HTMLCanvasElement;
  private terrainRevoltas: HTMLCanvasElement;
  private terrainCap3: HTMLCanvasElement;

  constructor() {
    this.terrainCap1 = this.buildCap1TerrainCache();
    this.terrainExpansao = this.buildExpansaoTerrainCache();
    this.terrainCap2 = this.buildCap2TerrainCache();
    this.terrainRevoltas = this.buildRevoltasTerrainCache();
    this.terrainCap3 = this.buildCap3TerrainCache();
  }

  private buildCap1TerrainCache(): HTMLCanvasElement {
    const off = document.createElement('canvas');
    off.width = WORLD_W;
    off.height = WORLD_H;
    const c = off.getContext('2d');
    if (!c) return off;

    // 1. Rich Atlantic forest meadow base
    const grassGrad = c.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    grassGrad.addColorStop(0, '#366745');
    grassGrad.addColorStop(0.5, '#3d704a');
    grassGrad.addColorStop(1, '#2f5c3e');
    c.fillStyle = grassGrad;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    for (let i = 0; i < 160; i++) {
      const px = ((i * 197 + 53) % (WORLD_W - 60)) + 30;
      const py = ((i * 313 + 71) % (WORLD_H - 60)) + 30;
      const r = 16 + (i % 5) * 7;
      c.fillStyle = i % 2 === 0 ? 'rgba(42, 85, 55, 0.34)' : 'rgba(84, 134, 72, 0.22)';
      c.beginPath();
      c.ellipse(px, py, r * 1.2, r * 0.85, (i % 6) * 0.4, 0, Math.PI * 2);
      c.fill();
    }

    for (let i = 0; i < 220; i++) {
      const gx = ((i * 251 + 41) % (WORLD_W - 140)) + 70;
      const gy = ((i * 179 + 97) % (WORLD_H - 140)) + 70;
      if (gx > 810 && gy > 660) continue;
      c.strokeStyle = i % 3 === 0 ? '#508a58' : '#2a5237';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(gx, gy);
      c.lineTo(gx - 3, gy - 5);
      c.moveTo(gx, gy);
      c.lineTo(gx + 3, gy - 5);
      c.stroke();

      if (i % 13 === 0) {
        c.fillStyle = i % 26 === 0 ? '#f4d378' : '#f4ece0';
        c.beginPath();
        c.arc(gx + 2, gy - 5, 2, 0, Math.PI * 2);
        c.fill();
      }
    }

    const drawRoadSegment = (x: number, y: number, w: number, h: number) => {
      c.fillStyle = '#997543';
      roundRect(c, x - 5, y - 5, w + 10, h + 10, 14);
      c.fill();
      c.fillStyle = '#cfa971';
      roundRect(c, x, y, w, h, 10);
      c.fill();
      c.fillStyle = 'rgba(255, 238, 198, 0.22)';
      roundRect(c, x + 6, y + 6, Math.max(4, w - 12), Math.max(4, h - 12), 7);
      c.fill();
    };

    const drawRoadSpline = (points: Array<[number, number]>, width: number) => {
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.strokeStyle = '#997543';
      c.lineWidth = width + 10;
      c.beginPath();
      points.forEach((p, idx) => (idx === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
      c.stroke();

      c.strokeStyle = '#cfa971';
      c.lineWidth = width;
      c.beginPath();
      points.forEach((p, idx) => (idx === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
      c.stroke();

      c.strokeStyle = 'rgba(255, 238, 198, 0.22)';
      c.lineWidth = width - 14;
      c.beginPath();
      points.forEach((p, idx) => (idx === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
      c.stroke();
    };

    drawRoadSegment(256, 294, 730, 64);
    drawRoadSegment(600, 274, 80, 96);
    drawRoadSpline(
      [
        [530, 456],
        [400, 535],
        [248, 635],
      ],
      58
    );
    drawRoadSegment(170, 608, 178, 70);
    drawRoadSegment(468, 466, 60, 266);
    drawRoadSegment(748, 466, 62, 266);
    drawRoadSegment(468, 676, 342, 64);
    drawRoadSpline(
      [
        [758, 470],
        [855, 560],
        [914, 638],
      ],
      58
    );
    drawRoadSegment(865, 610, 172, 62);

    for (let i = 0; i < 95; i++) {
      const rx = 200 + ((i * 173) % 860);
      const ry = 290 + ((i * 211) % 440);
      c.fillStyle = i % 2 === 0 ? 'rgba(92, 58, 33, 0.2)' : 'rgba(255, 245, 215, 0.26)';
      c.beginPath();
      c.arc(rx, ry, 2 + (i % 2), 0, Math.PI * 2);
      c.fill();
    }

    // Central Stone Plaza
    c.fillStyle = '#8b7350';
    roundRect(c, 512, 336, 256, 162, 22);
    c.fill();
    c.fillStyle = '#c8b48e';
    roundRect(c, 518, 342, 244, 150, 18);
    c.fill();

    for (let py = 352; py < 482; py += 18) {
      const rowOffset = ((py - 352) / 18) % 2 === 0 ? 0 : 12;
      for (let px = 528 + rowOffset; px < 746; px += 26) {
        c.fillStyle = (px + py) % 3 === 0 ? '#b7a17b' : '#bda883';
        roundRect(c, px, py, 20, 12, 3);
        c.fill();
      }
    }

    c.strokeStyle = '#927c58';
    c.lineWidth = 2;
    roundRect(c, 526, 350, 228, 134, 14);
    c.stroke();

    // Quilombo garden patch
    c.fillStyle = '#6c4f2d';
    roundRect(c, 122, 636, 56, 56, 8);
    c.fill();
    for (let gy = 644; gy < 686; gy += 12) {
      c.fillStyle = '#3f7d41';
      for (let gx = 130; gx < 172; gx += 12) {
        c.beginPath();
        c.arc(gx, gy, 4, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Sugarcane base soil
    c.fillStyle = '#5f4728';
    roundRect(c, 1060, 332, 105, 132, 8);
    c.fill();
    c.strokeStyle = '#4a3118';
    c.lineWidth = 2;
    roundRect(c, 1060, 332, 105, 132, 8);
    c.stroke();

    // Sandy shoreline
    c.fillStyle = '#d4b378';
    c.fillRect(814, 680, WORLD_W - 814, 24);
    c.fillStyle = '#e4c791';
    c.fillRect(820, 680, WORLD_W - 820, 8);

    return off;
  }

  private buildCap2TerrainCache(): HTMLCanvasElement {
    const off = document.createElement('canvas');
    off.width = WORLD_W;
    off.height = WORLD_H;
    const c = off.getContext('2d');
    if (!c) return off;

    // 1. Minas Gerais highland earth & mountain grass base
    const highlandGrad = c.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    highlandGrad.addColorStop(0, '#5a5c38');
    highlandGrad.addColorStop(0.45, '#68623d');
    highlandGrad.addColorStop(1, '#4f5434');
    c.fillStyle = highlandGrad;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    // Ironstone red-ochre highland soil patches
    for (let i = 0; i < 150; i++) {
      const px = ((i * 223 + 67) % (WORLD_W - 80)) + 40;
      const py = ((i * 283 + 51) % (WORLD_H - 80)) + 40;
      const r = 18 + (i % 5) * 8;
      c.fillStyle =
        i % 3 === 0
          ? 'rgba(138, 86, 48, 0.25)'
          : i % 3 === 1
            ? 'rgba(72, 82, 46, 0.34)'
            : 'rgba(120, 106, 78, 0.22)';
      c.beginPath();
      c.ellipse(px, py, r * 1.25, r * 0.8, (i % 5) * 0.5, 0, Math.PI * 2);
      c.fill();
    }

    // Pebbly sandy riverbanks framing the Rio Aurífero
    c.fillStyle = '#a48758';
    c.fillRect(CAP2_RIVER.x - 16, 0, CAP2_RIVER.w + 32, WORLD_H);
    c.fillStyle = '#c5a46c';
    c.fillRect(CAP2_RIVER.x - 9, 0, CAP2_RIVER.w + 18, WORLD_H);

    // 2. Stone-paved streets ("pé-de-moleque") in the Arraial Minerador
    const drawStoneStreet = (x: number, y: number, w: number, h: number) => {
      c.fillStyle = '#6c6252';
      roundRect(c, x - 5, y - 5, w + 10, h + 10, 12);
      c.fill();
      c.fillStyle = '#a49781';
      roundRect(c, x, y, w, h, 9);
      c.fill();

      // Subtle cobblestone dots
      for (let sy = y + 6; sy < y + h - 8; sy += 16) {
        for (let sx = x + 6; sx < x + w - 10; sx += 20) {
          c.fillStyle = (sx + sy) % 2 === 0 ? '#938670' : '#b2a690';
          roundRect(c, sx, sy, 13, 9, 3);
          c.fill();
        }
      }
    };

    const drawEarthTrail = (x: number, y: number, w: number, h: number) => {
      c.fillStyle = '#8b623b';
      roundRect(c, x - 4, y - 4, w + 8, h + 8, 12);
      c.fill();
      c.fillStyle = '#be925d';
      roundRect(c, x, y, w, h, 9);
      c.fill();
    };

    // West bank trails (Lavra <-> Bridge <-> Encosta da Serra)
    drawEarthTrail(198, 294, 152, 60);
    drawEarthTrail(276, 336, 62, 344);
    drawEarthTrail(196, 636, 158, 66);
    drawEarthTrail(308, 430, 96, 56);

    // East bank cobblestone streets
    drawStoneStreet(468, 428, 126, 60); // Bridge to Praça
    drawStoneStreet(664, 268, 82, 86); // Praça to Baroque Church
    drawStoneStreet(664, 298, 392, 60); // North stone road connecting Baroque Church & Casa de Fundição
    drawStoneStreet(548, 466, 60, 256); // West side of Praça hall
    drawStoneStreet(806, 466, 60, 256); // East side of Praça hall
    drawStoneStreet(548, 666, 318, 62); // South avenue in front of Praça hall
    drawStoneStreet(824, 624, 224, 62); // East street to Taberna
    drawStoneStreet(852, 346, 58, 300); // Connector between Casa de Fundição & Taberna

    // 3. Cobblestone Praça do Arraial (central stone square)
    c.fillStyle = '#6f6452';
    roundRect(c, 570, 330, 268, 164, 20);
    c.fill();
    c.fillStyle = '#bcb097';
    roundRect(c, 576, 336, 256, 152, 16);
    c.fill();

    for (let py = 346; py < 478; py += 18) {
      const offX = ((py - 346) / 18) % 2 === 0 ? 0 : 12;
      for (let px = 586 + offX; px < 818; px += 26) {
        c.fillStyle = (px + py) % 3 === 0 ? '#a99c83' : '#b2a68d';
        roundRect(c, px, py, 19, 12, 3);
        c.fill();
      }
    }

    c.strokeStyle = '#7e715b';
    c.lineWidth = 2;
    roundRect(c, 586, 346, 236, 132, 12);
    c.stroke();

    return off;
  }

  private buildCap3TerrainCache(): HTMLCanvasElement {
    const off = document.createElement('canvas');
    off.width = WORLD_W;
    off.height = WORLD_H;
    const c = off.getContext('2d');
    if (!c) return off;

    // 1. Lush tropical Carioca coastal base
    const baseGrad = c.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    baseGrad.addColorStop(0, '#316144');
    baseGrad.addColorStop(0.55, '#3b6d4c');
    baseGrad.addColorStop(1, '#2a533a');
    c.fillStyle = baseGrad;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle botanical lawn patches
    for (let i = 0; i < 150; i++) {
      const px = ((i * 211 + 47) % (WORLD_W - 80)) + 40;
      const py = ((i * 283 + 61) % (WORLD_H - 80)) + 40;
      const r = 16 + (i % 5) * 6;
      c.fillStyle = i % 2 === 0 ? 'rgba(34, 78, 52, 0.34)' : 'rgba(84, 136, 86, 0.2)';
      c.beginPath();
      c.ellipse(px, py, r * 1.25, r * 0.8, (i % 6) * 0.4, 0, Math.PI * 2);
      c.fill();
    }

    // 2. Urban granite cobblestone avenues of early-19th-century Rio de Janeiro
    const drawUrbanStreet = (x: number, y: number, w: number, h: number) => {
      c.fillStyle = '#6c665a';
      roundRect(c, x - 5, y - 5, w + 10, h + 10, 10);
      c.fill();
      c.fillStyle = '#b4ab98';
      roundRect(c, x, y, w, h, 8);
      c.fill();

      // Neat Rio cut-granite paving stones
      for (let sy = y + 6; sy < y + h - 8; sy += 16) {
        for (let sx = x + 6; sx < x + w - 10; sx += 22) {
          c.fillStyle = (sx + sy) % 2 === 0 ? '#a69d89' : '#bfb6a3';
          roundRect(c, sx, sy, 16, 10, 2);
          c.fill();
        }
      }
    };

    // Main urban axes connecting all 6 historic sites (including Real Biblioteca)
    drawUrbanStreet(214, 254, 62, 412); // West Avenue (Imprensa Régia <-> Largo Urbano)
    drawUrbanStreet(214, 266, 832, 56); // Rua Direita / North Avenue (Imprensa <-> Paço <-> Real Biblioteca)
    drawUrbanStreet(976, 242, 58, 36); // Cobblestone entrance path connecting Rua Direita to Real Biblioteca
    drawUrbanStreet(798, 250, 62, 260); // East Avenue to Alfândega & Cais
    drawUrbanStreet(806, 462, 276, 84); // Grand Granite Quay Promenade (Cais do Porto)
    drawUrbanStreet(214, 636, 496, 76); // South Civic Avenue (Largo Urbano <-> Assembleia e Ipiranga)
    drawUrbanStreet(598, 488, 78, 92); // South connection from Praça do Paço to Assembleia
    drawUrbanStreet(606, 244, 68, 86); // Grand approach from Paço Real to Praça

    // 3. Praça do Paço Real (formal Portuguese limestone square)
    c.fillStyle = '#6e6658';
    roundRect(c, 466, 312, 348, 186, 18);
    c.fill();
    c.fillStyle = '#cfc4ac';
    roundRect(c, 472, 318, 336, 174, 14);
    c.fill();

    // Formal tiled checkerboard courtyard pattern
    for (let py = 328; py < 480; py += 20) {
      const offX = ((py - 328) / 20) % 2 === 0 ? 0 : 12;
      for (let px = 484 + offX; px < 794; px += 26) {
        c.fillStyle = (px + py) % 3 === 0 ? '#bfb49b' : '#c7bca3';
        roundRect(c, px, py, 20, 14, 3);
        c.fill();
      }
    }

    // Decorative classical framing border inside Praça do Paço
    c.strokeStyle = '#8b7e66';
    c.lineWidth = 2.2;
    roundRect(c, 484, 330, 312, 150, 10);
    c.stroke();

    // Granite seawall coping bordering Guanabara Bay
    c.fillStyle = '#7b7365';
    c.fillRect(946, 546, WORLD_W - 946, 18);
    c.fillRect(946, 546, 18, 206);
    c.fillRect(726, 731, WORLD_W - 726, 18);
    c.fillStyle = '#a9a08d';
    c.fillRect(950, 549, WORLD_W - 950, 10);
    c.fillRect(730, 734, WORLD_W - 730, 10);

    return off;
  }

  private buildExpansaoTerrainCache(): HTMLCanvasElement {
    const off = document.createElement('canvas');
    off.width = WORLD_W;
    off.height = WORLD_H;
    const c = off.getContext('2d');
    if (!c) return off;

    // 1. Transitional Brazilian interior-to-coast landscape (Sertão ochre-olive west -> Atlantic green east)
    const baseGrad = c.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    baseGrad.addColorStop(0, '#5a6b3b');
    baseGrad.addColorStop(0.42, '#476b3e');
    baseGrad.addColorStop(0.82, '#356343');
    baseGrad.addColorStop(1, '#2c553b');
    c.fillStyle = baseGrad;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle organic sertão & tropical woodland patches
    for (let i = 0; i < 165; i++) {
      const px = ((i * 223 + 37) % (WORLD_W - 140)) + 40;
      const py = ((i * 293 + 59) % (WORLD_H - 80)) + 40;
      const r = 16 + (i % 5) * 7;
      const isWest = px < 520;
      c.fillStyle = isWest
        ? i % 2 === 0
          ? 'rgba(138, 108, 62, 0.24)'
          : 'rgba(84, 102, 52, 0.26)'
        : i % 2 === 0
          ? 'rgba(34, 78, 52, 0.30)'
          : 'rgba(86, 134, 74, 0.20)';
      c.beginPath();
      c.ellipse(px, py, r * 1.25, r * 0.8, (i % 6) * 0.45, 0, Math.PI * 2);
      c.fill();
    }

    // Coastal golden sandy shore strip bordering the eastern Atlantic ocean
    c.fillStyle = '#d8be89';
    c.fillRect(EXPANSAO_RIVER.coastX - 28, 0, 42, WORLD_H);
    c.fillStyle = '#c9ac74';
    c.fillRect(EXPANSAO_RIVER.coastX - 32, 0, 8, WORLD_H);

    // 2. Frontier packed-earth roads connecting all 6 sites and both bridges
    const drawFrontierTrail = (x: number, y: number, w: number, h: number) => {
      c.fillStyle = '#74522f';
      roundRect(c, x - 5, y - 5, w + 10, h + 10, 14);
      c.fill();
      c.fillStyle = '#be965d';
      roundRect(c, x, y, w, h, 10);
      c.fill();

      c.fillStyle = 'rgba(148, 106, 56, 0.35)';
      for (let i = 0; i < Math.floor((w + h) / 14); i++) {
        const px = x + 6 + ((i * 37) % Math.max(12, w - 12));
        const py = y + 6 + ((i * 53) % Math.max(12, h - 12));
        c.fillRect(px, py, 5, 3);
      }
    };

    // North main east-west road & building approaches
    drawFrontierTrail(184, 314, 824, 60);
    drawFrontierTrail(188, 256, 66, 72); // Acampamento Sertanista
    drawFrontierTrail(562, 248, 68, 80); // Missão Jesuítica
    drawFrontierTrail(938, 258, 68, 72); // Posto da União Ibérica

    // North-south bridge corridors
    drawFrontierTrail(356, 360, 64, 396); // West bridge spine
    drawFrontierTrail(782, 360, 64, 396); // East bridge spine

    // South riverfront trail + South main east-west trail & building approaches
    drawFrontierTrail(356, 514, 490, 48);
    drawFrontierTrail(184, 708, 834, 60);
    drawFrontierTrail(184, 680, 62, 40); // Marco de Fronteira
    drawFrontierTrail(564, 686, 66, 36); // Curral e Porto Fluvial
    drawFrontierTrail(944, 686, 72, 36); // Forte e Porto do Recife

    // Dutch Recife stone-paved quay yard (Mauritsstad)
    c.fillStyle = '#6f6556';
    roundRect(c, 872, 564, 224, 174, 14);
    c.fill();
    c.fillStyle = '#c1b59c';
    roundRect(c, 878, 570, 212, 162, 10);
    c.fill();
    for (let py = 580; py < 724; py += 18) {
      for (let px = 886; px < 1082; px += 22) {
        c.fillStyle = (px + py) % 3 === 0 ? '#afa288' : '#b8ac92';
        roundRect(c, px, py, 16, 11, 2);
        c.fill();
      }
    }

    // Central frontier crossroads stone compass clearing
    c.fillStyle = '#735b3c';
    roundRect(c, 536, 314, 136, 102, 18);
    c.fill();
    c.fillStyle = '#c9b48d';
    roundRect(c, 542, 320, 124, 90, 14);
    c.fill();
    c.strokeStyle = '#8b6d43';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(604, 365, 24, 0, Math.PI * 2);
    c.stroke();

    return off;
  }

  private buildRevoltasTerrainCache(): HTMLCanvasElement {
    const off = document.createElement('canvas');
    off.width = WORLD_W;
    off.height = WORLD_H;
    const c = off.getContext('2d');
    if (!c) return off;

    // 1. Colonial town meadow & twilight-olive courtyard grass base
    const grassGrad = c.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    grassGrad.addColorStop(0, '#3a5d3e');
    grassGrad.addColorStop(0.5, '#426643');
    grassGrad.addColorStop(1, '#315037');
    c.fillStyle = grassGrad;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle organic meadow mottling
    for (let i = 0; i < 150; i++) {
      const px = ((i * 211 + 61) % (WORLD_W - 60)) + 30;
      const py = ((i * 307 + 43) % (WORLD_H - 60)) + 30;
      const r = 16 + (i % 5) * 7;
      c.fillStyle = i % 2 === 0 ? 'rgba(38, 72, 46, 0.34)' : 'rgba(92, 128, 72, 0.22)';
      c.beginPath();
      c.arc(px, py, r, 0, Math.PI * 2);
      c.fill();
    }

    // 2. Interconnected cobblestone & packed-earth streets
    const drawStreet = (x: number, y: number, w: number, h: number, r = 12) => {
      c.fillStyle = '#6f5c43';
      roundRect(c, x - 3, y - 3, w + 6, h + 6, r + 2);
      c.fill();
      c.fillStyle = '#b9a684';
      roundRect(c, x, y, w, h, r);
      c.fill();
      // Subtle cobblestone paver lines
      c.fillStyle = 'rgba(84, 66, 44, 0.16)';
      for (let sx = x + 6; sx < x + w - 10; sx += 22) {
        for (let sy = y + 6; sy < y + h - 8; sy += 16) {
          const offset = ((sy - y) / 16) % 2 === 0 ? 0 : 9;
          c.fillRect(sx + (offset % 14), sy, 14, 9);
        }
      }
    };

    // North avenue (Armazém do Maranhão -> Rio das Mortes -> North Bridge -> Olinda/Recife)
    drawStreet(188, 296, 852, 60, 14);
    // West avenue (Armazém do Maranhão -> Oficina dos Alfaiates)
    drawStreet(196, 256, 62, 478, 14);
    // North central avenue (Arraial do Rio das Mortes -> Praça Central)
    drawStreet(516, 248, 64, 108, 12);
    // East-of-plaza vertical corridor (links North Ave, Plaza, South Bridge Ave, South Ave)
    drawStreet(674, 296, 60, 444, 12);
    // South Bridge avenue (crosses South Stone Bridge to Casa de Fundição de Vila Rica)
    drawStreet(674, 582, 246, 60, 12);
    // East avenue (Olinda/Recife -> Casa de Fundição de Vila Rica)
    drawStreet(958, 260, 68, 474, 14);
    // South-west avenue (Oficina dos Alfaiates -> Sobrado dos Letrados -> East-of-plaza corridor)
    drawStreet(188, 682, 546, 60, 14);
    // South-east avenue + connector (South Bridge -> Casa de Fundição entrance)
    drawStreet(852, 582, 60, 160, 12);
    drawStreet(852, 682, 188, 60, 14);
    // Plaza south connector down to Sobrado dos Letrados
    drawStreet(516, 496, 64, 72, 12);

    // 3. Central Cobblestone Square ("Praça Central") around Fountain (548, 422)
    c.fillStyle = '#735e42';
    roundRect(c, 412, 336, 272, 172, 24);
    c.fill();
    c.fillStyle = '#c8b896';
    roundRect(c, 418, 342, 260, 160, 20);
    c.fill();
    c.strokeStyle = '#8b734e';
    c.lineWidth = 2.4;
    roundRect(c, 426, 350, 244, 144, 16);
    c.stroke();

    // Decorative radial stone tiles in Praça Central
    c.strokeStyle = 'rgba(92, 70, 44, 0.24)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(REVOLTAS_FOUNTAIN.x, REVOLTAS_FOUNTAIN.y, 44, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(REVOLTAS_FOUNTAIN.x, REVOLTAS_FOUNTAIN.y, 64, 0, Math.PI * 2);
    c.stroke();
    for (let a = 0; a < 12; a++) {
      const ang = (a * Math.PI) / 6;
      c.beginPath();
      c.moveTo(
        REVOLTAS_FOUNTAIN.x + Math.cos(ang) * 30,
        REVOLTAS_FOUNTAIN.y + Math.sin(ang) * 30
      );
      c.lineTo(
        REVOLTAS_FOUNTAIN.x + Math.cos(ang) * 64,
        REVOLTAS_FOUNTAIN.y + Math.sin(ang) * 64
      );
      c.stroke();
    }

    // Corner garden flower beds inside Praça Central
    const planters: Array<[number, number]> = [
      [444, 366],
      [652, 366],
      [444, 478],
      [652, 478],
    ];
    for (const [px, py] of planters) {
      c.fillStyle = '#6f5536';
      c.beginPath();
      c.arc(px, py, 12, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#2d633d';
      c.beginPath();
      c.arc(px, py, 9, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#e8b944';
      c.beginPath();
      c.arc(px - 3, py - 2, 2.2, 0, Math.PI * 2);
      c.arc(px + 3, py + 2, 2.2, 0, Math.PI * 2);
      c.fill();
    }

    // Subtle wooden benches framing the central plaza
    c.fillStyle = '#6b4222';
    c.fillRect(474, 356, 32, 7);
    c.fillRect(590, 356, 32, 7);
    c.fillRect(474, 480, 32, 7);
    c.fillRect(590, 480, 32, 7);

    // Subtle cobblestone flecks around landmarks
    for (let i = 0; i < 120; i++) {
      const rx = 180 + ((i * 173) % 860);
      const ry = 240 + ((i * 139) % 520);
      c.fillStyle = i % 3 === 0 ? 'rgba(255, 245, 220, 0.2)' : 'rgba(65, 48, 28, 0.16)';
      c.fillRect(rx, ry, 4, 3);
    }

    return off;
  }

  render(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const { cssW, cssH, zoom, cameraX, cameraY, time, chapter } = state;

    ctx.save();
    ctx.fillStyle =
      chapter === 'cap1'
        ? '#183123'
        : chapter === 'cap2'
          ? '#242e1c'
          : chapter === 'cap3'
            ? '#26211a'
            : chapter === 'cap4'
              ? '#211c19'
              : '#163226';
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.scale(zoom, zoom);
    ctx.translate(-cameraX, -cameraY);

    if (chapter === 'cap1') {
      this.renderCap1World(ctx, state, time);
    } else if (chapter === 'cap2') {
      this.renderExpansaoWorld(ctx, state, time);
    } else if (chapter === 'cap3') {
      this.renderCap2World(ctx, state, time);
    } else if (chapter === 'cap4') {
      this.renderRevoltasWorld(ctx, state, time);
    } else {
      this.renderCap3World(ctx, state, time);
    }

    // Subtle golden-hour sunlight wash across worlds
    const sunWash = ctx.createRadialGradient(1140, 120, 40, 680, 440, 980);
    sunWash.addColorStop(
      0,
      chapter === 'cap1'
        ? 'rgba(255, 224, 152, 0.14)'
        : chapter === 'cap2'
          ? 'rgba(255, 218, 134, 0.16)'
          : chapter === 'cap3'
            ? 'rgba(255, 214, 126, 0.17)'
            : chapter === 'cap4'
              ? 'rgba(255, 206, 128, 0.17)'
              : 'rgba(255, 232, 168, 0.16)'
    );
    sunWash.addColorStop(0.55, 'rgba(255, 212, 130, 0.03)');
    sunWash.addColorStop(1, 'rgba(18, 12, 8, 0.15)');
    ctx.fillStyle = sunWash;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    ctx.restore();

    if (state.showGameplayOverlays) {
      this.drawOffscreenWayfinders(ctx, state);
      this.drawMinimap(ctx, state);
    }
  }

  private renderExpansaoWorld(
    ctx: CanvasRenderingContext2D,
    state: RenderState,
    time: number
  ): void {
    ctx.drawImage(this.terrainExpansao, 0, 0);

    this.drawExpansaoRiverAndCoast(ctx, time);
    this.drawWalkTarget(ctx, state);

    for (const m of EXPANSAO_MISSIONS) {
      this.drawInteractionRing(ctx, m, state);
    }

    for (const m of EXPANSAO_MISSIONS) {
      this.drawExpansaoBuilding(ctx, m, time);
    }

    for (const [lx, ly] of EXPANSAO_LANTERNS) {
      this.drawLantern(ctx, lx, ly, time);
    }

    this.drawSortedActors(ctx, EXPANSAO_MISSIONS, state);
    this.drawParticles(ctx, state.particles);

    // Native forest borders & scattered interior/coastal trees
    this.drawExpansaoBorders(ctx, time);
    for (const [tx, ty, sc] of EXPANSAO_TREES) {
      this.drawTree(ctx, tx, ty, sc, time);
    }

    this.drawCreatures(ctx, state.creatures, time);

    if (state.showGameplayOverlays) {
      for (const m of EXPANSAO_MISSIONS) {
        this.drawBuildingLabel(ctx, m, state.completedMissions.has(m.id));
      }
      this.drawFloatingTexts(ctx, state.floatingTexts);
    }
  }

  private drawExpansaoRiverAndCoast(ctx: CanvasRenderingContext2D, time: number): void {
    const { y, h, coastX, westBridgeLeft, westBridgeRight, eastBridgeLeft, eastBridgeRight } =
      EXPANSAO_RIVER;

    // 1. Eastern Atlantic Ocean waters
    const seaGrad = ctx.createLinearGradient(coastX, 0, WORLD_W, 0);
    seaGrad.addColorStop(0, '#277092');
    seaGrad.addColorStop(0.55, '#1d5a7b');
    seaGrad.addColorStop(1, '#154461');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(coastX, 0, WORLD_W - coastX, WORLD_H);

    // Coastal wave foam & horizontal ripples
    ctx.strokeStyle = 'rgba(235, 248, 255, 0.42)';
    ctx.lineWidth = 2;
    for (let wy = 24; wy < WORLD_H - 20; wy += 36) {
      const shift = Math.sin(time * 2.2 + wy * 0.08) * 3;
      ctx.beginPath();
      ctx.moveTo(coastX + 4 + shift, wy);
      ctx.quadraticCurveTo(coastX + 8 + shift, wy + 12, coastX + 4 + shift, wy + 24);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(182, 232, 248, 0.28)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 14; i++) {
      const rx = coastX + 24 + (i % 3) * 34 + Math.sin(time * 1.4 + i) * 6;
      const ry = 48 + i * 58;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + 12, ry - 4, rx + 24, ry);
      ctx.stroke();
    }

    // Small Dutch merchant ship bobbing off Recife port
    const bobY = Math.sin(time * 1.7) * 3;
    const shipX = 1212;
    const shipY = 636 + bobY;
    ctx.fillStyle = 'rgba(10, 26, 38, 0.32)';
    ctx.beginPath();
    ctx.ellipse(shipX, shipY + 18, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a361a';
    ctx.beginPath();
    ctx.moveTo(shipX - 28, shipY);
    ctx.lineTo(shipX + 26, shipY);
    ctx.lineTo(shipX + 18, shipY + 15);
    ctx.lineTo(shipX - 20, shipY + 15);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2d190b';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = '#3d2410';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(shipX, shipY);
    ctx.lineTo(shipX, shipY - 38);
    ctx.stroke();
    ctx.fillStyle = '#f8edd2';
    ctx.beginPath();
    ctx.moveTo(shipX, shipY - 34);
    ctx.quadraticCurveTo(shipX - 20, shipY - 20, shipX, shipY - 6);
    ctx.closePath();
    ctx.fill();
    // Orange/white/blue Dutch pennant on mast
    ctx.fillStyle = '#e88228';
    ctx.fillRect(shipX, shipY - 40, 13, 3.5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(shipX, shipY - 36.5, 13, 3.5);
    ctx.fillStyle = '#23538c';
    ctx.fillRect(shipX, shipY - 33, 13, 3.5);

    // 2. Broad Navigable Interior River (flowing west -> east into Atlantic)
    ctx.fillStyle = '#735838';
    ctx.fillRect(0, y - 6, coastX + 4, h + 12);
    const riverGrad = ctx.createLinearGradient(0, y, 0, y + h);
    riverGrad.addColorStop(0, '#2a6f8f');
    riverGrad.addColorStop(0.5, '#3588ad');
    riverGrad.addColorStop(1, '#246280');
    ctx.fillStyle = riverGrad;
    ctx.fillRect(0, y, coastX + 6, h);

    // Animated eastward water currents
    ctx.strokeStyle = 'rgba(202, 240, 255, 0.34)';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 18; i++) {
      const flowX = ((i * 78 + time * 32) % (coastX - 40)) + 12;
      const flowY = y + 12 + (i % 3) * 18;
      ctx.beginPath();
      ctx.moveTo(flowX, flowY);
      ctx.quadraticCurveTo(flowX + 16, flowY - 3, flowX + 32, flowY);
      ctx.stroke();
    }

    // 3. Animated wooden canoes navigating along the river stretches
    const drawCanoe = (cx: number, cy: number, dir: 1 | -1) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      // Water wake
      ctx.strokeStyle = 'rgba(220, 246, 255, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-24, -4);
      ctx.lineTo(-34, -8);
      ctx.moveTo(-24, 4);
      ctx.lineTo(-34, 8);
      ctx.stroke();
      // Dugout wooden hull
      ctx.fillStyle = '#6b4220';
      ctx.strokeStyle = '#2d1a0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.quadraticCurveTo(0, -9, 24, 0);
      ctx.quadraticCurveTo(0, 9, -22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cargo baskets (Drogas do Sertão)
      ctx.fillStyle = '#c8964e';
      ctx.fillRect(-6, -3.5, 9, 7);
      ctx.fillStyle = '#3d6e41';
      ctx.fillRect(5, -2.5, 5, 5);
      // Paddler silhouette
      ctx.fillStyle = '#8b5a34';
      ctx.beginPath();
      ctx.arc(-11, 0, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3d2410';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-11, 2);
      ctx.lineTo(-14, 10 + Math.sin(time * 5 + cx * 0.05) * 2);
      ctx.stroke();
      ctx.restore();
    };

    const canoe1X = 188 + Math.sin(time * 0.45) * 86;
    drawCanoe(canoe1X, y + 26, Math.cos(time * 0.45) >= 0 ? 1 : -1);

    const canoe2X = 600 + Math.sin(time * 0.38 + 1.4) * 116;
    drawCanoe(canoe2X, y + 28, Math.cos(time * 0.38 + 1.4) >= 0 ? 1 : -1);

    const canoe3X = 996 + Math.sin(time * 0.42 + 2.8) * 82;
    drawCanoe(canoe3X, y + 32, Math.cos(time * 0.42 + 2.8) >= 0 ? 1 : -1);

    // 4. Fluvial landing pier on the south bank near Curral do Sertão (Drogas do Sertão)
    ctx.fillStyle = '#6e4926';
    ctx.strokeStyle = '#36200d';
    ctx.lineWidth = 1.6;
    ctx.fillRect(572, y + h - 10, 52, 24);
    ctx.strokeRect(572, y + h - 10, 52, 24);
    for (let px = 578; px < 622; px += 9) {
      ctx.beginPath();
      ctx.moveTo(px, y + h - 10);
      ctx.lineTo(px, y + h + 14);
      ctx.stroke();
    }
    // Spice & cacao baskets on pier
    ctx.fillStyle = '#c88c42';
    ctx.beginPath();
    ctx.arc(584, y + h + 4, 5, 0, Math.PI * 2);
    ctx.arc(596, y + h + 6, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4f2b14';
    ctx.beginPath();
    ctx.arc(584, y + h + 4, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 5. Two sturdy wooden colonial bridges spanning the navigable river
    const drawTimberBridge = (bx: number, bw: number) => {
      ctx.fillStyle = 'rgba(12, 16, 12, 0.28)';
      ctx.fillRect(bx + 5, y - 4, bw, h + 14);

      ctx.fillStyle = '#926438';
      ctx.strokeStyle = '#3c2310';
      ctx.lineWidth = 2.2;
      ctx.fillRect(bx, y - 8, bw, h + 16);
      ctx.strokeRect(bx, y - 8, bw, h + 16);

      // Horizontal planks
      ctx.strokeStyle = 'rgba(54, 32, 14, 0.52)';
      ctx.lineWidth = 1.4;
      for (let py = y - 2; py < y + h + 6; py += 9) {
        ctx.beginPath();
        ctx.moveTo(bx + 2, py);
        ctx.lineTo(bx + bw - 2, py);
        ctx.stroke();
      }

      // Bridge railings & posts
      ctx.fillStyle = '#5c381b';
      ctx.fillRect(bx - 3, y - 10, 6, h + 20);
      ctx.fillRect(bx + bw - 3, y - 10, 6, h + 20);
      ctx.fillStyle = '#c79758';
      for (const py of [y - 10, y + h / 2 - 2, y + h + 5]) {
        ctx.fillRect(bx - 4, py, 8, 6);
        ctx.fillRect(bx + bw - 4, py, 8, 6);
      }
    };

    drawTimberBridge(westBridgeLeft, westBridgeRight - westBridgeLeft);
    drawTimberBridge(eastBridgeLeft, eastBridgeRight - eastBridgeLeft);
  }

  private drawExpansaoBuilding(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    time: number
  ): void {
    const { x, y, w, h, id } = m;

    // Ground drop shadow
    ctx.fillStyle = 'rgba(12, 16, 12, 0.28)';
    roundRect(ctx, x + 8, y + 11, w, h, 5);
    ctx.fill();

    if (id === 'uniao_iberica') {
      // Stone coastal watch-fort (Posto da União Ibérica)
      ctx.fillStyle = '#a89d8a';
      ctx.strokeStyle = '#4c4336';
      ctx.lineWidth = 2.6;
      roundRect(ctx, x, y + 14, w, h - 14, 4);
      ctx.fill();
      ctx.stroke();

      // Corner stone bastions
      ctx.fillStyle = '#928773';
      ctx.fillRect(x - 6, y + 10, 26, 26);
      ctx.strokeRect(x - 6, y + 10, 26, 26);
      ctx.fillRect(x + w - 20, y + 10, 26, 26);
      ctx.strokeRect(x + w - 20, y + 10, 26, 26);

      // Crenelated parapet merlons
      ctx.fillStyle = '#b9ae9a';
      for (let mx = x + 22; mx < x + w - 26; mx += 22) {
        ctx.fillRect(mx, y + 6, 14, 12);
        ctx.strokeRect(mx, y + 6, 14, 12);
      }

      // Watchtower roof & Iberian crimson-gold flag
      ctx.fillStyle = '#8b3220';
      ctx.fillRect(x + 28, y + 26, w - 56, 32);
      ctx.strokeRect(x + 28, y + 26, w - 56, 32);

      // Flagpole + waving Habsburg/Iberian crimson & gold pennant
      const wave = Math.sin(time * 3.8) * 3;
      ctx.strokeStyle = '#3c2411';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + 26);
      ctx.lineTo(x + w / 2, y - 16);
      ctx.stroke();
      ctx.fillStyle = '#9c2420';
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y - 16);
      ctx.lineTo(x + w / 2 + 30, y - 10 + wave);
      ctx.lineTo(x + w / 2, y - 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#eab338';
      ctx.fillRect(x + w / 2 + 5, y - 11 + wave * 0.3, 10, 3);

      // Coastal bronze cannons pointing east toward the sea
      ctx.fillStyle = '#2d2925';
      ctx.fillRect(x + w - 4, y + 48, 18, 6);
      ctx.fillRect(x + w - 4, y + 72, 18, 6);

      // Heavy timber gate
      ctx.fillStyle = '#5a361a';
      roundRect(ctx, x + w / 2 - 18, y + h - 42, 36, 42, 12);
      ctx.fill();
      ctx.strokeStyle = '#2d1a0b';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      return;
    }

    if (id === 'recife_holandes') {
      // Forte e Porto do Recife — Dutch stepped-gable sobrados + brick bastion
      // Left stone fort bastion
      ctx.fillStyle = '#9d907b';
      ctx.strokeStyle = '#4c3e2c';
      ctx.lineWidth = 2.4;
      ctx.fillRect(x, y + 28, 52, h - 28);
      ctx.strokeRect(x, y + 28, 52, h - 28);
      ctx.fillStyle = '#754122';
      ctx.fillRect(x + 8, y + 36, 36, 20);

      // Twin Dutch stepped-gable townhouses (Mauritsstad)
      const drawDutchHouse = (hx: number, hw: number, bodyColor: string, roofColor: string) => {
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = '#4c2f1c';
        ctx.lineWidth = 2.2;
        ctx.fillRect(hx, y + 32, hw, h - 32);
        ctx.strokeRect(hx, y + 32, hw, h - 32);

        // Stepped Dutch gable (empena escalonada)
        ctx.fillStyle = roofColor;
        ctx.fillRect(hx + 4, y + 20, hw - 8, 14);
        ctx.fillRect(hx + 12, y + 10, hw - 24, 12);
        ctx.fillRect(hx + 20, y + 2, hw - 40, 10);
        ctx.strokeRect(hx + 4, y + 20, hw - 8, 14);
        ctx.strokeRect(hx + 12, y + 10, hw - 24, 12);

        // Tall Dutch paned windows
        ctx.fillStyle = '#2c3d4f';
        ctx.fillRect(hx + 10, y + 46, 14, 18);
        ctx.fillRect(hx + hw - 24, y + 46, 14, 18);
        ctx.strokeStyle = '#f5e8cc';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(hx + 10, y + 46, 14, 18);
        ctx.strokeRect(hx + hw - 24, y + 46, 14, 18);
      };

      drawDutchHouse(x + 54, 64, '#e6cfb0', '#a9482c');
      drawDutchHouse(x + 120, 66, '#d9a468', '#8d3b24');

      // Dutch WIC tricolor pennant (orange, white, blue)
      const wave = Math.sin(time * 3.5 + 1) * 2.5;
      ctx.strokeStyle = '#332012';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x + 26, y + 28);
      ctx.lineTo(x + 26, y - 14);
      ctx.stroke();
      ctx.fillStyle = '#e88228';
      ctx.fillRect(x + 26, y - 14 + wave * 0.25, 24, 4.5);
      ctx.fillStyle = '#f7f4eb';
      ctx.fillRect(x + 26, y - 9.5 + wave * 0.25, 24, 4.5);
      ctx.fillStyle = '#214f88';
      ctx.fillRect(x + 26, y - 5 + wave * 0.25, 24, 4.5);

      // Central warehouse archway door
      ctx.fillStyle = '#4f2f16';
      roundRect(ctx, x + w / 2 - 14, y + h - 38, 28, 38, 8);
      ctx.fill();
      return;
    }

    if (id === 'acampamento_sertanista') {
      // Sertanista camp clearing with canvas tents, crates & glowing campfire
      ctx.fillStyle = '#a48354';
      ctx.strokeStyle = '#5c4120';
      ctx.lineWidth = 2;
      roundRect(ctx, x, y + 10, w, h - 10, 14);
      ctx.fill();
      ctx.stroke();

      // Left pitched expedition canvas tent
      ctx.fillStyle = '#e8d7b4';
      ctx.strokeStyle = '#5c4120';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 14, y + 72);
      ctx.lineTo(x + 48, y + 18);
      ctx.lineTo(x + 82, y + 72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4a2e16';
      ctx.beginPath();
      ctx.moveTo(x + 40, y + 72);
      ctx.lineTo(x + 48, y + 42);
      ctx.lineTo(x + 56, y + 72);
      ctx.closePath();
      ctx.fill();

      // Right smaller canvas tent & supply crates
      ctx.fillStyle = '#dfd0ac';
      ctx.beginPath();
      ctx.moveTo(x + 98, y + 68);
      ctx.lineTo(x + 128, y + 24);
      ctx.lineTo(x + 158, y + 68);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Supply barrels & packs
      ctx.fillStyle = '#734822';
      ctx.fillRect(x + 18, y + 80, 22, 16);
      ctx.strokeRect(x + 18, y + 80, 22, 16);
      ctx.fillStyle = '#8b572a';
      ctx.beginPath();
      ctx.arc(x + 142, y + 86, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Animated crackling campfire in center foreground
      const flicker = Math.sin(time * 12) * 2.2;
      ctx.fillStyle = '#4c3828';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 24, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d9581e';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 25, 8 + flicker * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8cf52';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 26, 4.5 + flicker * 0.25, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    if (id === 'missao_jesuitica') {
      // Jesuit reduction church (red sandstone/terracotta façade + cloister wings + roça)
      // Side cloister wings
      ctx.fillStyle = '#e7d5b4';
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 2.2;
      ctx.fillRect(x, y + 48, w, h - 48);
      ctx.strokeRect(x, y + 48, w, h - 48);

      // Terracotta roof over cloister wings
      ctx.fillStyle = '#9c4328';
      ctx.fillRect(x - 4, y + 42, w + 8, 12);
      ctx.strokeRect(x - 4, y + 42, w + 8, 12);

      // Cloister arches
      ctx.fillStyle = '#4a2e18';
      for (const ax of [x + 12, x + 32, x + w - 46, x + w - 26]) {
        roundRect(ctx, ax, y + 72, 14, 24, 6);
        ctx.fill();
      }

      // Central sandstone missionary church nave & pediment
      ctx.fillStyle = '#d79e6c';
      ctx.strokeStyle = '#5c3419';
      ctx.lineWidth = 2.6;
      ctx.fillRect(x + 48, y + 24, w - 96, h - 24);
      ctx.strokeRect(x + 48, y + 24, w - 96, h - 24);

      ctx.beginPath();
      ctx.moveTo(x + 42, y + 26);
      ctx.lineTo(x + w / 2, y - 4);
      ctx.lineTo(x + w - 42, y + 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Missionary cross on top
      ctx.strokeStyle = '#2d1a0b';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y - 22);
      ctx.lineTo(x + w / 2, y - 3);
      ctx.moveTo(x + w / 2 - 7, y - 15);
      ctx.lineTo(x + w / 2 + 7, y - 15);
      ctx.stroke();

      // Bell niche & arched mission portal
      ctx.fillStyle = '#472914';
      roundRect(ctx, x + w / 2 - 7, y + 14, 14, 16, 6);
      ctx.fill();
      ctx.fillStyle = '#d8a638';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 24, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#543219';
      roundRect(ctx, x + w / 2 - 15, y + h - 42, 30, 42, 12);
      ctx.fill();
      return;
    }

    if (id === 'curral_fluvial') {
      // Sertão wooden cattle corral + rustic vaqueiro leather shelter
      // Packed-earth corral yard
      ctx.fillStyle = '#b48a54';
      ctx.strokeStyle = '#593718';
      ctx.lineWidth = 2;
      roundRect(ctx, x, y + 8, w, h - 8, 8);
      ctx.fill();
      ctx.stroke();

      // Left thatched vaqueiro ranch shelter
      ctx.fillStyle = '#7e5229';
      ctx.fillRect(x + 10, y + 24, 62, 54);
      ctx.strokeRect(x + 10, y + 24, 62, 54);
      ctx.fillStyle = '#b68942';
      ctx.beginPath();
      ctx.moveTo(x + 4, y + 32);
      ctx.lineTo(x + 41, y + 6);
      ctx.lineTo(x + 78, y + 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Split-rail wooden fence enclosing cattle on right
      ctx.strokeStyle = '#543214';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 82, y + 22, w - 92, h - 44);
      // Fence posts
      ctx.fillStyle = '#43250d';
      for (let fx = x + 82; fx <= x + w - 12; fx += 22) {
        ctx.fillRect(fx - 2, y + 18, 4, 10);
        ctx.fillRect(fx - 2, y + h - 26, 4, 10);
      }

      // Stylized cattle inside corral
      const drawOx = (ox: number, oy: number, bodyCol: string) => {
        ctx.fillStyle = bodyCol;
        roundRect(ctx, ox, oy, 22, 12, 5);
        ctx.fill();
        ctx.fillStyle = '#3b2412';
        ctx.fillRect(ox + 19, oy + 2, 6, 7);
        ctx.strokeStyle = '#f2e3c0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ox + 23, oy + 2);
        ctx.lineTo(ox + 26, oy - 2);
        ctx.moveTo(ox + 23, oy + 8);
        ctx.lineTo(ox + 26, oy + 11);
        ctx.stroke();
      };
      drawOx(x + 96, y + 38, '#7a4520');
      drawOx(x + 132, y + 58, '#e8d9be');

      // Open wooden corral gate at bottom center
      ctx.fillStyle = '#4c2c13';
      ctx.fillRect(x + w / 2 - 14, y + h - 14, 28, 12);
      return;
    }

    // marco_fronteira — Treaty of Madrid (1750) Limestone Boundary Obelisk + Cartographer Pavilion
    ctx.fillStyle = '#9c927d';
    ctx.strokeStyle = '#4c4435';
    ctx.lineWidth = 2.2;
    roundRect(ctx, x + 6, y + 24, w - 12, h - 24, 10);
    ctx.fill();
    ctx.stroke();

    // Cartographer royal canvas pavilion on right
    ctx.fillStyle = '#f2e3be';
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 2;
    ctx.fillRect(x + 86, y + 38, 60, 50);
    ctx.strokeRect(x + 86, y + 38, 60, 50);
    ctx.fillStyle = '#244766';
    ctx.beginPath();
    ctx.moveTo(x + 80, y + 40);
    ctx.lineTo(x + 116, y + 14);
    ctx.lineTo(x + 152, y + 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Stepped stone pedestal + tall carved Padrão Obelisk ("1750") on left
    ctx.fillStyle = '#b9b09c';
    ctx.fillRect(x + 18, y + 72, 54, 18);
    ctx.strokeRect(x + 18, y + 72, 54, 18);
    ctx.fillStyle = '#cfc6b3';
    ctx.fillRect(x + 26, y + 58, 38, 16);
    ctx.strokeRect(x + 26, y + 58, 38, 16);

    // Tall limestone boundary obelisk
    ctx.fillStyle = '#e5ddc8';
    ctx.strokeStyle = '#564d3b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 34, y + 58);
    ctx.lineTo(x + 38, y + 2);
    ctx.lineTo(x + 45, y - 10);
    ctx.lineTo(x + 52, y + 2);
    ctx.lineTo(x + 56, y + 58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Carved gold seal & "1750" inscription on obelisk
    ctx.fillStyle = '#c89228';
    ctx.beginPath();
    ctx.arc(x + 45, y + 18, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '700 8px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#4a3c26';
    ctx.textAlign = 'center';
    ctx.fillText('1750', x + 45, y + 40);
  }

  private drawExpansaoBorders(ctx: CanvasRenderingContext2D, time: number): void {
    for (let bx = 38; bx < EXPANSAO_RIVER.coastX - 30; bx += 78) {
      this.drawTree(ctx, bx, 46, 1.04, time);
      this.drawTree(ctx, bx, WORLD_H - 40, 1.04, time);
    }
    for (let by = 112; by < WORLD_H - 72; by += 76) {
      if (by > EXPANSAO_RIVER.y - 30 && by < EXPANSAO_RIVER.y + EXPANSAO_RIVER.h + 30) continue;
      this.drawTree(ctx, 42, by, 1.06, time);
    }
  }

  private renderCap1World(ctx: CanvasRenderingContext2D, state: RenderState, time: number): void {
    ctx.drawImage(this.terrainCap1, 0, 0);

    this.drawStreamAndCanefield(ctx, time);
    this.drawHarborAndCaravel(ctx, time);
    this.drawFountain(ctx, FOUNTAIN.x, FOUNTAIN.y, FOUNTAIN.radius, time);
    this.drawWalkTarget(ctx, state);

    for (const m of MISSIONS) {
      this.drawInteractionRing(ctx, m, state);
    }

    for (const m of MISSIONS) {
      this.drawCap1Building(ctx, m, time);
    }

    for (const [lx, ly] of LANTERNS) {
      this.drawLantern(ctx, lx, ly, time);
    }

    this.drawSortedActors(ctx, MISSIONS, state);
    this.drawParticles(ctx, state.particles);

    this.drawForestBorders(ctx, time);
    for (const [tx, ty, scale] of TREES) {
      this.drawTree(ctx, tx, ty, scale, time);
    }

    this.drawCreatures(ctx, state.creatures, time);

    if (state.showGameplayOverlays) {
      for (const m of MISSIONS) {
        this.drawBuildingLabel(ctx, m, state.completedMissions.has(m.id));
      }
      this.drawFloatingTexts(ctx, state.floatingTexts);
    }
  }

  private renderCap2World(ctx: CanvasRenderingContext2D, state: RenderState, time: number): void {
    ctx.drawImage(this.terrainCap2, 0, 0);

    this.drawGoldRiverAndBridge(ctx, time);
    this.drawFountain(ctx, CAP2_FOUNTAIN.x, CAP2_FOUNTAIN.y, CAP2_FOUNTAIN.radius, time);
    this.drawWalkTarget(ctx, state);

    for (const m of CAP2_MISSIONS) {
      this.drawInteractionRing(ctx, m, state);
    }

    for (const m of CAP2_MISSIONS) {
      this.drawCap2Building(ctx, m, time);
    }

    for (const [lx, ly] of CAP2_LANTERNS) {
      this.drawLantern(ctx, lx, ly, time);
    }

    this.drawSortedActors(ctx, CAP2_MISSIONS, state);
    this.drawParticles(ctx, state.particles);

    // Rocky mountain ridges & highland Cerrado shrubs
    this.drawSierraBorders(ctx);
    for (const [rx, ry, sc] of CAP2_ROCKS) {
      this.drawRockOutcrop(ctx, rx, ry, sc);
    }
    for (const [sx, sy, sc] of CAP2_SHRUBS) {
      this.drawHighlandShrub(ctx, sx, sy, sc, time);
    }

    this.drawCreatures(ctx, state.creatures, time);

    if (state.showGameplayOverlays) {
      for (const m of CAP2_MISSIONS) {
        this.drawBuildingLabel(ctx, m, state.completedMissions.has(m.id));
      }
      this.drawFloatingTexts(ctx, state.floatingTexts);
    }
  }

  private renderCap3World(ctx: CanvasRenderingContext2D, state: RenderState, time: number): void {
    ctx.drawImage(this.terrainCap3, 0, 0);

    this.drawGuanabaraBayAndShips(ctx, time);
    this.drawMestreValentimFountain(ctx, CAP3_FOUNTAIN.x, CAP3_FOUNTAIN.y, CAP3_FOUNTAIN.radius, time);
    this.drawWalkTarget(ctx, state);

    for (const m of CAP3_MISSIONS) {
      this.drawInteractionRing(ctx, m, state);
    }

    for (const m of CAP3_MISSIONS) {
      this.drawCap3Building(ctx, m, time);
    }

    for (const [lx, ly] of CAP3_LANTERNS) {
      this.drawLantern(ctx, lx, ly, time);
    }

    this.drawSortedActors(ctx, CAP3_MISSIONS, state);
    this.drawParticles(ctx, state.particles);

    // Lush Carioca perimeter & swaying Imperial Palms
    this.drawCap3UrbanBorders(ctx, time);
    for (const [px, py, sc] of CAP3_PALMS) {
      this.drawTropicalPalm(ctx, px, py, sc, time);
    }

    this.drawCreatures(ctx, state.creatures, time);

    if (state.showGameplayOverlays) {
      for (const m of CAP3_MISSIONS) {
        this.drawBuildingLabel(ctx, m, state.completedMissions.has(m.id));
      }
      this.drawFloatingTexts(ctx, state.floatingTexts);
    }
  }

  private renderRevoltasWorld(
    ctx: CanvasRenderingContext2D,
    state: RenderState,
    time: number
  ): void {
    ctx.drawImage(this.terrainRevoltas, 0, 0);

    this.drawRevoltasCanalAndBridges(ctx, time);
    this.drawFountain(
      ctx,
      REVOLTAS_FOUNTAIN.x,
      REVOLTAS_FOUNTAIN.y,
      REVOLTAS_FOUNTAIN.radius,
      time
    );
    this.drawWalkTarget(ctx, state);

    for (const m of REVOLTAS_MISSIONS) {
      this.drawInteractionRing(ctx, m, state);
    }

    for (const m of REVOLTAS_MISSIONS) {
      this.drawRevoltasBuilding(ctx, m, time);
    }

    for (const [lx, ly] of REVOLTAS_LANTERNS) {
      this.drawLantern(ctx, lx, ly, time);
    }

    this.drawSortedActors(ctx, REVOLTAS_MISSIONS, state);
    this.drawParticles(ctx, state.particles);

    this.drawRevoltasBorders(ctx, time);
    for (const [tx, ty, sc] of REVOLTAS_TREES) {
      this.drawTree(ctx, tx, ty, sc, time);
    }

    this.drawCreatures(ctx, state.creatures, time);

    if (state.showGameplayOverlays) {
      for (const m of REVOLTAS_MISSIONS) {
        this.drawBuildingLabel(ctx, m, state.completedMissions.has(m.id));
      }
      this.drawFloatingTexts(ctx, state.floatingTexts);
    }
  }

  private drawRevoltasCanalAndBridges(ctx: CanvasRenderingContext2D, time: number): void {
    const { x, w, northBridgeTop, northBridgeBottom, southBridgeTop, southBridgeBottom } =
      REVOLTAS_CANAL;

    // Stone masonry canal embankments
    ctx.fillStyle = '#756857';
    ctx.fillRect(x - 9, 0, w + 18, WORLD_H);
    ctx.fillStyle = '#998b74';
    ctx.fillRect(x - 6, 0, 6, WORLD_H);
    ctx.fillRect(x + w, 0, 6, WORLD_H);

    // Canal water fill
    const waterGrad = ctx.createLinearGradient(x, 0, x + w, 0);
    waterGrad.addColorStop(0, '#1d536b');
    waterGrad.addColorStop(0.5, '#2b6f8c');
    waterGrad.addColorStop(1, '#1a4a61');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(x, 0, w, WORLD_H);

    // Animated water currents flowing southward
    ctx.strokeStyle = 'rgba(204, 236, 245, 0.28)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const wy = ((i * 58 + time * 26) % (WORLD_H + 40)) - 20;
      const wx = x + 14 + (i % 3) * 18;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + Math.sin(time * 2 + i) * 3, wy + 12, wx, wy + 24);
      ctx.stroke();
    }

    // Subtle stone masonry seam lines along canal ledges
    ctx.strokeStyle = 'rgba(54, 43, 32, 0.35)';
    ctx.lineWidth = 1.2;
    for (let y = 16; y < WORLD_H; y += 26) {
      ctx.beginPath();
      ctx.moveTo(x - 8, y);
      ctx.lineTo(x, y);
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w + 8, y);
      ctx.stroke();
    }

    // Draw both arched colonial stone bridges
    const drawStoneBridge = (topY: number, bottomY: number) => {
      const bh = bottomY - topY;
      // Bridge shadow on water
      ctx.fillStyle = 'rgba(12, 24, 34, 0.42)';
      ctx.fillRect(x - 4, bottomY, w + 8, 10);

      // Cobblestone bridge deck
      ctx.fillStyle = '#c4b493';
      ctx.fillRect(x - 10, topY, w + 20, bh);

      // Transverse stone arch pavers
      ctx.strokeStyle = 'rgba(84, 68, 48, 0.38)';
      ctx.lineWidth = 1.4;
      for (let px = x - 6; px <= x + w + 6; px += 12) {
        ctx.beginPath();
        ctx.moveTo(px, topY + 6);
        ctx.lineTo(px, bottomY - 6);
        ctx.stroke();
      }

      // North & South stone parapets with carved keystones
      ctx.fillStyle = '#8b7b63';
      ctx.fillRect(x - 12, topY - 4, w + 24, 9);
      ctx.fillRect(x - 12, bottomY - 5, w + 24, 9);
      ctx.fillStyle = '#b4a386';
      ctx.fillRect(x - 12, topY - 4, w + 24, 3);
      ctx.fillRect(x - 12, bottomY - 5, w + 24, 3);

      // Corner stone bollards & center keystone
      const posts = [x - 12, x + w / 2 - 4, x + w + 4];
      for (const px of posts) {
        ctx.fillStyle = '#6f614d';
        ctx.fillRect(px, topY - 6, 8, 12);
        ctx.fillRect(px, bottomY - 6, 8, 12);
        ctx.fillStyle = '#d4c5a8';
        ctx.fillRect(px + 1, topY - 5, 6, 4);
        ctx.fillRect(px + 1, bottomY - 5, 6, 4);
      }
    };

    drawStoneBridge(northBridgeTop, northBridgeBottom);
    drawStoneBridge(southBridgeTop, southBridgeBottom);
  }

  private drawRevoltasBuilding(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    time: number
  ): void {
    const { x, y, w, h, id } = m;

    // Grounded architectural contact shadow
    ctx.fillStyle = 'rgba(18, 12, 8, 0.34)';
    roundRect(ctx, x + 7, y + 10, w, h, 8);
    ctx.fill();

    if (id === 'beckman') {
      // Armazém do Maranhão (1684) — colonial timber & stucco port warehouse with crates
      ctx.fillStyle = '#ead9b7';
      ctx.strokeStyle = '#4f351e';
      ctx.lineWidth = 2.2;
      roundRect(ctx, x, y + 36, w, h - 36, 4);
      ctx.fill();
      ctx.stroke();

      // Timber framing beams
      ctx.fillStyle = '#6c4322';
      ctx.fillRect(x + 8, y + 36, 7, h - 36);
      ctx.fillRect(x + w - 15, y + 36, 7, h - 36);
      ctx.fillRect(x, y + 66, w, 5);

      // Terracotta hip roof
      ctx.fillStyle = '#9c4328';
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 40);
      ctx.lineTo(x + 22, y + 6);
      ctx.lineTo(x + w - 22, y + 6);
      ctx.lineTo(x + w + 10, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#522112';
      ctx.stroke();

      // Roof tile ribs
      ctx.strokeStyle = 'rgba(58, 22, 12, 0.34)';
      ctx.lineWidth = 1.4;
      for (let rx = x + 6; rx < x + w - 6; rx += 14) {
        ctx.beginPath();
        ctx.moveTo(rx, y + 39);
        ctx.lineTo(rx + 4, y + 12);
        ctx.stroke();
      }

      // Hoist beam & pulley under gable
      ctx.fillStyle = '#543318';
      ctx.fillRect(x + w / 2 - 3, y + 32, 6, 12);

      // Wide warehouse double doors
      ctx.fillStyle = '#5d371a';
      ctx.fillRect(x + w / 2 - 22, y + h - 42, 44, 42);
      ctx.strokeStyle = '#38200d';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + w / 2 - 22, y + h - 42, 44, 42);
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + h - 42);
      ctx.lineTo(x + w / 2, y + h);
      ctx.stroke();

      // Stacked trade crates & cotton sacks outside
      ctx.fillStyle = '#996534';
      ctx.fillRect(x + 18, y + h - 22, 20, 18);
      ctx.strokeStyle = '#4a2e14';
      ctx.lineWidth = 1.3;
      ctx.strokeRect(x + 18, y + h - 22, 20, 18);
      ctx.fillStyle = '#d9c59d';
      ctx.beginPath();
      ctx.ellipse(x + w - 26, y + h - 10, 13, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (id === 'emboabas') {
      // Arraial do Rio das Mortes (1707–1709) — mining camp stockade, cabin & sluice trough
      // Wooden stockade fence back
      ctx.fillStyle = '#6c4727';
      for (let px = x + 4; px < x + w - 4; px += 11) {
        ctx.fillRect(px, y + 14, 8, h - 18);
      }

      // Main timber & wattle-and-daub miner lodge
      ctx.fillStyle = '#d9c39b';
      ctx.strokeStyle = '#4c321b';
      ctx.lineWidth = 2.2;
      roundRect(ctx, x + 16, y + 36, w - 32, h - 38, 4);
      ctx.fill();
      ctx.stroke();

      // Weathered wooden shingle roof
      ctx.fillStyle = '#7b4927';
      ctx.beginPath();
      ctx.moveTo(x + 6, y + 40);
      ctx.lineTo(x + w / 2, y + 6);
      ctx.lineTo(x + w - 6, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3f2310';
      ctx.stroke();

      // Camp door & iron lantern glow
      ctx.fillStyle = '#4e2f18';
      ctx.fillRect(x + w / 2 - 14, y + h - 38, 28, 36);
      ctx.fillStyle = '#2d4b5e';
      ctx.fillRect(x + 28, y + 54, 22, 18);
      ctx.fillRect(x + w - 50, y + 54, 22, 18);

      // Gold-washing sluice trough & crossed banner poles
      ctx.fillStyle = '#7e5530';
      ctx.fillRect(x + 12, y + h - 16, 46, 10);
      ctx.fillStyle = '#3c84a3';
      ctx.fillRect(x + 15, y + h - 13, 40, 4);
      const glint = 0.55 + Math.sin(time * 5.2) * 0.4;
      ctx.fillStyle = `rgba(255, 224, 98, ${glint})`;
      ctx.beginPath();
      ctx.arc(x + 32, y + h - 11, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'mascates') {
      // Ponte e Praça de Olinda/Recife (1710–1711) — Olinda colonial sobrado + Recife arcade + Pelourinho
      // Left wing: Whitewashed Olinda sobrado
      ctx.fillStyle = '#f3e8cf';
      ctx.strokeStyle = '#4e3722';
      ctx.lineWidth = 2;
      roundRect(ctx, x, y + 32, 86, h - 32, 3);
      ctx.fill();
      ctx.stroke();

      // Right wing: Ochre-gold Recife merchant house
      ctx.fillStyle = '#e5c68a';
      roundRect(ctx, x + 94, y + 38, w - 94, h - 38, 3);
      ctx.fill();
      ctx.stroke();

      // Roofs
      ctx.fillStyle = '#a4432a';
      ctx.beginPath();
      ctx.moveTo(x - 6, y + 34);
      ctx.lineTo(x + 43, y + 6);
      ctx.lineTo(x + 90, y + 34);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#572214';
      ctx.stroke();

      ctx.fillStyle = '#8b3a24';
      ctx.beginPath();
      ctx.moveTo(x + 90, y + 40);
      ctx.lineTo(x + 140, y + 14);
      ctx.lineTo(x + w + 6, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Arched doors & blue-trimmed colonial windows
      ctx.fillStyle = '#2c5878';
      ctx.fillRect(x + 14, y + 48, 18, 22);
      ctx.fillRect(x + 52, y + 48, 18, 22);
      ctx.fillRect(x + 114, y + 52, 18, 20);
      ctx.fillRect(x + 146, y + 52, 18, 20);
      ctx.fillStyle = '#5d371a';
      ctx.fillRect(x + 128, y + h - 34, 24, 34);

      // Stone Pelourinho pillar between Olinda and Recife
      ctx.fillStyle = '#9b8d74';
      ctx.fillRect(x + 86, y + 50, 8, h - 52);
      ctx.fillStyle = '#d9caa8';
      ctx.beginPath();
      ctx.arc(x + 90, y + 48, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#524432';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else if (id === 'vila_rica') {
      // Casa de Fundição de Vila Rica (1720) — heavy stone royal foundry + furnace arch + tall chimney at x+34, y-24
      // Tall brick foundry chimney aligned with engine.ts smoke emitter (x + 34, y - 24)
      ctx.fillStyle = '#6c3926';
      ctx.fillRect(x + 26, y - 24, 16, 46);
      ctx.fillStyle = '#472417';
      ctx.fillRect(x + 23, y - 26, 22, 6);

      // Heavy stone walls
      ctx.fillStyle = '#c8bdab';
      ctx.strokeStyle = '#443b31';
      ctx.lineWidth = 2.4;
      roundRect(ctx, x, y + 36, w, h - 36, 4);
      ctx.fill();
      ctx.stroke();

      // Dark rust-tile hip roof
      ctx.fillStyle = '#8b3722';
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 40);
      ctx.lineTo(x + 24, y + 8);
      ctx.lineTo(x + w - 24, y + 8);
      ctx.lineTo(x + w + 10, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4b1d11';
      ctx.stroke();

      // Stone quoins on corners
      ctx.fillStyle = '#8a7f70';
      for (let qy = y + 42; qy < y + h - 8; qy += 16) {
        ctx.fillRect(x + 2, qy, 10, 10);
        ctx.fillRect(x + w - 12, qy, 10, 10);
      }

      // Iron-barred treasury windows
      const drawBarredWindow = (wx: number, wy: number) => {
        ctx.fillStyle = '#2a221d';
        ctx.fillRect(wx, wy, 24, 24);
        ctx.strokeStyle = '#6e655c';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(wx, wy, 24, 24);
        ctx.beginPath();
        ctx.moveTo(wx + 8, wy);
        ctx.lineTo(wx + 8, wy + 24);
        ctx.moveTo(wx + 16, wy);
        ctx.lineTo(wx + 16, wy + 24);
        ctx.stroke();
      };
      drawBarredWindow(x + 24, y + 54);
      drawBarredWindow(x + w - 48, y + 54);

      // Glowing molten-gold foundry furnace arch & heavy door
      const firePulse = 0.72 + Math.sin(time * 6.5) * 0.22;
      ctx.fillStyle = '#4b3b2c';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 36, 20, Math.PI, 0);
      ctx.lineTo(x + w / 2 + 20, y + h);
      ctx.lineTo(x + w / 2 - 20, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(245, 146, 36, ${firePulse})`;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 22, 11, Math.PI, 0);
      ctx.lineTo(x + w / 2 + 11, y + h - 4);
      ctx.lineTo(x + w / 2 - 11, y + h - 4);
      ctx.closePath();
      ctx.fill();

      // Golden Crown seal plaque above door
      ctx.fillStyle = '#eab338';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 52, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5c3a14';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else if (id === 'inconfidencia') {
      // Sobrado dos Letrados (1789) — 2-story Vila Rica townhouse, wrought-iron balconies, warm candlelit windows & Libertas triangle
      ctx.fillStyle = '#f0e2c6';
      ctx.strokeStyle = '#4c341d';
      ctx.lineWidth = 2.2;
      roundRect(ctx, x, y + 32, w, h - 32, 4);
      ctx.fill();
      ctx.stroke();

      // Pitched colonial roof
      ctx.fillStyle = '#913825';
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 36);
      ctx.lineTo(x + 22, y + 5);
      ctx.lineTo(x + w - 22, y + 5);
      ctx.lineTo(x + w + 10, y + 36);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4f1e13';
      ctx.stroke();

      // Upper floor divider
      ctx.fillStyle = '#735536';
      ctx.fillRect(x, y + 66, w, 4);

      // Warm candlelit upper-floor windows + wrought-iron balconies
      const candleGlow = 0.78 + Math.sin(time * 5.4) * 0.16;
      const winXs = [x + 22, x + w / 2 - 12, x + w - 46];
      for (const wx of winXs) {
        ctx.fillStyle = `rgba(255, 214, 112, ${candleGlow})`;
        ctx.fillRect(wx, y + 40, 24, 24);
        ctx.strokeStyle = '#472c18';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(wx, y + 40, 24, 24);
        // Iron balcony railing
        ctx.strokeStyle = '#252124';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(wx - 3, y + 56, 30, 10);
      }

      // Wooden arched entrance door
      ctx.fillStyle = '#4d2d18';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 30, 15, Math.PI, 0);
      ctx.lineTo(x + w / 2 + 15, y + h);
      ctx.lineTo(x + w / 2 - 15, y + h);
      ctx.closePath();
      ctx.fill();

      // Subtle white-and-crimson Libertas triangle flag emblem hanging near door
      ctx.fillStyle = '#f8f0dc';
      ctx.fillRect(x + 24, y + 76, 26, 18);
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x + 24, y + 76, 26, 18);
      ctx.fillStyle = '#b42d24';
      ctx.beginPath();
      ctx.moveTo(x + 37, y + 79);
      ctx.lineTo(x + 44, y + 91);
      ctx.lineTo(x + 30, y + 91);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'conjuracao_baiana') {
      // Oficina dos Alfaiates (Salvador, 1798) — colonial ochre-rose workshop, cloth awning, fabric bolts & pasted pasquins
      ctx.fillStyle = '#e8c499';
      ctx.strokeStyle = '#4f331c';
      ctx.lineWidth = 2.2;
      roundRect(ctx, x, y + 34, w, h - 34, 4);
      ctx.fill();
      ctx.stroke();

      // Terracotta roof
      ctx.fillStyle = '#a64528';
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 38);
      ctx.lineTo(x + 20, y + 8);
      ctx.lineTo(x + w - 20, y + 8);
      ctx.lineTo(x + w + 10, y + 38);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#582312';
      ctx.stroke();

      // Striped blue-white-red-gold artisan awning (recalling Salvador & 1798 ribbons)
      const stripeColors = ['#1f5138', '#f6ecd4', '#264b78', '#f6ecd4', '#9e2e26', '#f6ecd4'];
      const stripeW = (w - 20) / stripeColors.length;
      for (let i = 0; i < stripeColors.length; i++) {
        ctx.fillStyle = stripeColors[i];
        ctx.fillRect(x + 10 + i * stripeW, y + 40, stripeW + 0.6, 16);
      }
      ctx.strokeStyle = '#4c3018';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x + 10, y + 40, w - 20, 16);

      // Workshop doorway & tailor's wooden table with cloth bolts
      ctx.fillStyle = '#553219';
      ctx.fillRect(x + w / 2 - 16, y + h - 42, 32, 42);

      // Fabric bolts displayed on left bench
      ctx.fillStyle = '#734723';
      ctx.fillRect(x + 14, y + h - 24, 42, 16);
      ctx.fillStyle = '#255c42';
      ctx.fillRect(x + 17, y + h - 28, 14, 7);
      ctx.fillStyle = '#b4352a';
      ctx.fillRect(x + 33, y + h - 28, 16, 7);

      // Pasted handwritten broadsheets ("pasquins") on the right facade
      ctx.fillStyle = '#fbf2d6';
      ctx.strokeStyle = '#6c4f2e';
      ctx.lineWidth = 1;
      ctx.fillRect(x + w - 48, y + 66, 15, 19);
      ctx.strokeRect(x + w - 48, y + 66, 15, 19);
      ctx.fillRect(x + w - 29, y + 70, 14, 18);
      ctx.strokeRect(x + w - 29, y + 70, 14, 18);
      ctx.fillStyle = '#4e351a';
      ctx.fillRect(x + w - 45, y + 70, 9, 1.5);
      ctx.fillRect(x + w - 45, y + 74, 9, 1.5);
      ctx.fillRect(x + w - 45, y + 78, 7, 1.5);
      ctx.fillRect(x + w - 26, y + 74, 8, 1.5);
      ctx.fillRect(x + w - 26, y + 78, 8, 1.5);
    }
  }

  private drawRevoltasBorders(ctx: CanvasRenderingContext2D, time: number): void {
    for (let bx = 42; bx < WORLD_W - 32; bx += 78) {
      if (bx > REVOLTAS_CANAL.x - 34 && bx < REVOLTAS_CANAL.x + REVOLTAS_CANAL.w + 34) {
        continue;
      }
      this.drawTree(ctx, bx, 46, 1.04, time);
      this.drawTree(ctx, bx, WORLD_H - 40, 1.04, time);
    }
    for (let by = 112; by < WORLD_H - 72; by += 76) {
      this.drawTree(ctx, 42, by, 1.05, time);
      this.drawTree(ctx, WORLD_W - 42, by, 1.05, time);
    }
  }

  private drawSortedActors(
    ctx: CanvasRenderingContext2D,
    missions: HistoricalMission[],
    state: RenderState
  ): void {
    type DrawItem = { y: number; draw: () => void };
    const actors: DrawItem[] = [];

    for (const m of missions) {
      actors.push({
        y: m.npc.y,
        draw: () => this.drawNpc(ctx, m, state),
      });
    }

    actors.push({
      y: state.playerY,
      draw: () => this.drawPlayer(ctx, state),
    });

    actors.sort((a, b) => a.y - b.y);
    for (const actor of actors) {
      actor.draw();
    }
  }

  private drawWalkTarget(ctx: CanvasRenderingContext2D, state: RenderState): void {
    if (!state.walkTarget || state.walkTarget.alpha <= 0.02) return;
    ctx.save();
    ctx.strokeStyle = `rgba(234, 179, 56, ${state.walkTarget.alpha})`;
    ctx.lineWidth = 2.5;
    const r = 10 + (1 - state.walkTarget.alpha) * 14;
    ctx.beginPath();
    ctx.arc(state.walkTarget.x, state.walkTarget.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // ==================== CHAPTER 3 SPECIFIC ENVIRONMENT ====================
  private drawGuanabaraBayAndShips(ctx: CanvasRenderingContext2D, time: number): void {
    // Deep sunlit Guanabara Bay covering SE (x>=960, y>=560) and South-East edge (x>=740, y>=745)
    const waterGrad = ctx.createLinearGradient(740, 560, WORLD_W, WORLD_H);
    waterGrad.addColorStop(0, '#1e6685');
    waterGrad.addColorStop(0.55, '#195674');
    waterGrad.addColorStop(1, '#123e57');

    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.moveTo(960, 560);
    ctx.lineTo(WORLD_W, 560);
    ctx.lineTo(WORLD_W, WORLD_H);
    ctx.lineTo(740, WORLD_H);
    ctx.lineTo(740, 745);
    ctx.lineTo(960, 745);
    ctx.closePath();
    ctx.fill();

    // Animated wave glints across Guanabara Bay
    ctx.strokeStyle = 'rgba(220, 245, 255, 0.28)';
    ctx.lineWidth = 1.6;
    for (let row = 0; row < 12; row++) {
      const wy = 582 + row * 24;
      const startX = wy >= 748 ? 764 : 980;
      for (let wx = startX; wx < WORLD_W - 24; wx += 56) {
        const shift = Math.sin(time * 2.1 + row * 1.1 + wx * 0.04) * 5;
        ctx.beginPath();
        ctx.moveTo(wx + shift, wy);
        ctx.quadraticCurveTo(wx + 11 + shift, wy - 3, wx + 22 + shift, wy);
        ctx.stroke();
      }
    }

    // Timber Customs Pier extending from the quay into the bay
    ctx.fillStyle = '#5c3b20';
    ctx.fillRect(986, 548, 86, 46);
    ctx.fillStyle = '#8b5c34';
    for (let py = 552; py < 592; py += 7) {
      ctx.fillRect(989, py, 80, 5);
    }
    // Pier wooden bollards
    ctx.fillStyle = '#3b220e';
    ctx.fillRect(990, 586, 8, 8);
    ctx.fillRect(1060, 586, 8, 8);

    // Cargo crates & English textile bales on the stone quay
    ctx.fillStyle = '#8e5d30';
    ctx.strokeStyle = '#3f2612';
    ctx.lineWidth = 1.5;
    ctx.fillRect(1082, 520, 22, 18);
    ctx.strokeRect(1082, 520, 22, 18);
    ctx.fillStyle = '#b98347';
    ctx.fillRect(1108, 524, 18, 15);
    ctx.strokeRect(1108, 524, 18, 15);
    ctx.fillStyle = '#d7c39a';
    ctx.fillRect(1088, 502, 18, 14);
    ctx.strokeRect(1088, 502, 18, 14);

    // Ship 1: British Merchant Ship (moored near customs pier)
    const bob1 = Math.sin(time * 2.2) * 2.6;
    ctx.save();
    ctx.translate(1118, 636 + bob1);
    // Water shadow
    ctx.fillStyle = 'rgba(10, 28, 42, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 54, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Hull
    ctx.fillStyle = '#4e2f18';
    ctx.strokeStyle = '#251409';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-48, 0);
    ctx.lineTo(44, 0);
    ctx.lineTo(54, -10);
    ctx.lineTo(36, 14);
    ctx.lineTo(-38, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Ochre merchant gunwale stripe
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(-38, 2, 74, 4);
    // Two masts & billowing white sails
    ctx.strokeStyle = '#3a2210';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(-14, -52);
    ctx.moveTo(16, 0);
    ctx.lineTo(16, -46);
    ctx.stroke();
    ctx.fillStyle = '#f8f0dc';
    ctx.beginPath();
    ctx.moveTo(-14, -46);
    ctx.quadraticCurveTo(6, -34, -14, -14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(16, -40);
    ctx.quadraticCurveTo(32, -28, 16, -12);
    ctx.closePath();
    ctx.fill();
    // British naval red/blue/white ensign pennant
    ctx.fillStyle = '#b42b2b';
    ctx.fillRect(-14, -54, 16, 8);
    ctx.fillStyle = '#1b3e73';
    ctx.fillRect(-14, -54, 7, 5);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-14, -51.5);
    ctx.lineTo(-7, -51.5);
    ctx.moveTo(-10.5, -54);
    ctx.lineTo(-10.5, -49);
    ctx.stroke();
    ctx.restore();

    // Ship 2: Portuguese Royal Brigantine (south-east Guanabara Bay)
    const bob2 = Math.sin(time * 1.9 + 1.8) * 2.4;
    ctx.save();
    ctx.translate(932, 796 + bob2);
    ctx.fillStyle = 'rgba(10, 28, 42, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, 11, 46, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5e391e';
    ctx.strokeStyle = '#251409';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-42, 0);
    ctx.lineTo(38, 0);
    ctx.lineTo(46, -8);
    ctx.lineTo(32, 12);
    ctx.lineTo(-32, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Royal blue stripe
    ctx.fillStyle = '#224778';
    ctx.fillRect(-32, 2, 64, 4);
    ctx.strokeStyle = '#3a2210';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -48);
    ctx.stroke();
    ctx.fillStyle = '#fbf3e0';
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.quadraticCurveTo(22, -30, 0, -10);
    ctx.closePath();
    ctx.fill();
    // Portuguese royal blue & gold standard
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, -50, 15, 8);
    ctx.fillStyle = '#1f4a80';
    ctx.fillRect(4, -48, 7, 4);
    ctx.fillStyle = '#eab338';
    ctx.fillRect(6, -47, 3, 2);
    ctx.restore();

    // Subtle iconic Sugarloaf (Pão de Açúcar) granite silhouette in far SE bay corner
    ctx.save();
    ctx.fillStyle = 'rgba(26, 62, 54, 0.72)';
    ctx.beginPath();
    ctx.moveTo(1168, WORLD_H);
    ctx.quadraticCurveTo(1204, 794, 1238, 818);
    ctx.quadraticCurveTo(1260, 772, WORLD_W, 804);
    ctx.lineTo(WORLD_W, WORLD_H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawMestreValentimFountain(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    time: number
  ): void {
    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x + 3, y + 6, r + 5, r * 0.78 + 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Octagonal granite basin
    ctx.fillStyle = '#8b8170';
    ctx.strokeStyle = '#4e463a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fountain water
    ctx.fillStyle = '#2d82a3';
    ctx.beginPath();
    ctx.arc(x, y, r - 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Animated water ripples
    const ripple = (time * 14) % (r - 8);
    ctx.strokeStyle = `rgba(225, 248, 255, ${1 - ripple / (r - 8)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(3, ripple), 0, Math.PI * 2);
    ctx.stroke();

    // Mestre Valentim's iconic granite pyramid obelisk centerpiece
    ctx.fillStyle = '#b4aa96';
    ctx.strokeStyle = '#5a5042';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y - 22);
    ctx.lineTo(x + 9, y + 4);
    ctx.lineTo(x - 9, y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Golden royal finial
    ctx.fillStyle = '#eab338';
    ctx.beginPath();
    ctx.arc(x, y - 23, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawCap3Building(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    time: number
  ): void {
    const { x, y, w, h, id } = m;

    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    roundRect(ctx, x + 7, y + 11, w, h, 8);
    ctx.fill();

    if (id === 'paco_real') {
      // Grand Neoclassical Royal Palace (Paço Real)
      ctx.fillStyle = '#f3e5c7';
      ctx.strokeStyle = '#5c3f24';
      ctx.lineWidth = 2.6;
      roundRect(ctx, x, y + 34, w, h - 34, 6);
      ctx.fill();
      ctx.stroke();

      // Terracotta palace roof
      ctx.fillStyle = '#993f24';
      ctx.beginPath();
      ctx.moveTo(x - 6, y + 40);
      ctx.lineTo(x + 20, y + 8);
      ctx.lineTo(x + w - 20, y + 8);
      ctx.lineTo(x + w + 6, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Central triangular royal pediment
      ctx.fillStyle = '#f8eed9';
      ctx.beginPath();
      ctx.moveTo(x + w / 2 - 48, y + 42);
      ctx.lineTo(x + w / 2, y + 10);
      ctx.lineTo(x + w / 2 + 48, y + 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Royal golden medallion coat of arms
      ctx.fillStyle = '#eab338';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 29, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1f4478';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 29, 4, 0, Math.PI * 2);
      ctx.fill();

      // Symmetrical palace windows with colonial teal shutters
      for (const wx of [x + 18, x + 52, x + w - 74, x + w - 40]) {
        ctx.fillStyle = '#2d586e';
        ctx.fillRect(wx, y + 54, 22, 32);
        ctx.strokeStyle = '#f9f1de';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(wx, y + 54, 22, 32);
        // Wrought-iron balcony railing
        ctx.fillStyle = '#2a221d';
        ctx.fillRect(wx - 2, y + 80, 26, 6);
      }

      // Grand royal portal
      ctx.fillStyle = '#4e2e17';
      roundRect(ctx, x + w / 2 - 20, y + h - 46, 40, 46, 12);
      ctx.fill();
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (id === 'cais_porto') {
      // Cais do Porto e Alfândega (Sandstone Royal Customs House)
      ctx.fillStyle = '#e2cfa8';
      ctx.strokeStyle = '#573c22';
      ctx.lineWidth = 2.5;
      roundRect(ctx, x, y + 32, w, h - 32, 6);
      ctx.fill();
      ctx.stroke();

      // Slate-terracotta pitched roof
      ctx.fillStyle = '#7e3c24';
      ctx.beginPath();
      ctx.moveTo(x - 6, y + 38);
      ctx.lineTo(x + 18, y + 6);
      ctx.lineTo(x + w - 18, y + 6);
      ctx.lineTo(x + w + 6, y + 38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Double customs cargo arches
      ctx.fillStyle = '#3b2413';
      roundRect(ctx, x + 22, y + h - 46, 36, 46, 14);
      ctx.fill();
      roundRect(ctx, x + w - 58, y + h - 46, 36, 46, 14);
      ctx.fill();

      // Central customs gold emblem & flag
      ctx.fillStyle = '#1f446b';
      roundRect(ctx, x + w / 2 - 18, y + 46, 36, 26, 6);
      ctx.fill();
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#eab338';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 59, 6, 0, Math.PI * 2);
      ctx.fill();

      // Flagpole fluttering on customs roof
      const flutter = Math.sin(time * 4) * 3;
      ctx.strokeStyle = '#3c2512';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + 10);
      ctx.lineTo(x + w / 2, y - 16);
      ctx.stroke();
      ctx.fillStyle = '#1f4a80';
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y - 16);
      ctx.lineTo(x + w / 2 + 18, y - 12 + flutter);
      ctx.lineTo(x + w / 2, y - 6);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'imprensa_regia') {
      // Tipografia da Imprensa Régia
      ctx.fillStyle = '#ebd7b5';
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 2.4;
      roundRect(ctx, x, y + 32, w, h - 32, 6);
      ctx.fill();
      ctx.stroke();

      // Deep burgundy-tiled colonial roof
      ctx.fillStyle = '#7c2e28';
      ctx.beginPath();
      ctx.moveTo(x - 5, y + 38);
      ctx.lineTo(x + 16, y + 8);
      ctx.lineTo(x + w - 16, y + 8);
      ctx.lineTo(x + w + 5, y + 38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Warm lit print-shop windows
      ctx.fillStyle = '#f6cf78';
      ctx.strokeStyle = '#4c2c16';
      ctx.lineWidth = 2;
      roundRect(ctx, x + 20, y + 50, 28, 30, 5);
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, x + w - 48, y + 50, 28, 30, 5);
      ctx.fill();
      ctx.stroke();

      // Doorway
      ctx.fillStyle = '#4a2b14';
      roundRect(ctx, x + w / 2 - 17, y + h - 44, 34, 44, 8);
      ctx.fill();

      // Paper stacks & ink barrel outside
      ctx.fillStyle = '#faf2de';
      ctx.fillRect(x + 12, y + h - 18, 18, 12);
      ctx.strokeStyle = '#7c5d39';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 12, y + h - 18, 18, 12);
      ctx.fillStyle = '#2d2326';
      ctx.beginPath();
      ctx.arc(x + w - 18, y + h - 10, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'largo_comercio') {
      // Largo Urbano e Comércio (Colonial Sobrado + Vibrant Quitanda Stalls)
      ctx.fillStyle = '#f0dec0';
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 2.4;
      roundRect(ctx, x, y + 30, w, h - 30, 6);
      ctx.fill();
      ctx.stroke();

      // Roof
      ctx.fillStyle = '#a34a26';
      ctx.beginPath();
      ctx.moveTo(x - 5, y + 36);
      ctx.lineTo(x + 16, y + 6);
      ctx.lineTo(x + w - 16, y + 6);
      ctx.lineTo(x + w + 5, y + 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Striped market awning across ground floor
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#a83424' : '#f7e5bc';
        ctx.fillRect(x + 10 + i * 20.5, y + 62, 20.5, 16);
      }
      ctx.strokeStyle = '#4c2814';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x + 10, y + 62, 164, 16);

      // Doorway
      ctx.fillStyle = '#4d2d16';
      roundRect(ctx, x + w / 2 - 16, y + h - 38, 32, 38, 6);
      ctx.fill();

      // Quitandeira woven baskets & tropical produce
      const basketColors = ['#d98b2b', '#4d8a42', '#c84b31'];
      basketColors.forEach((col, i) => {
        ctx.fillStyle = '#9e6d36';
        ctx.beginPath();
        ctx.arc(x + 26 + i * 20, y + h - 8, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x + 26 + i * 20, y + h - 9, 5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (id === 'caminho_ipiranga') {
      // Assembleia e Caminho do Ipiranga (Neoclassical Civic Hall + Independence Banner)
      ctx.fillStyle = '#f2e6ce';
      ctx.strokeStyle = '#4f3a21';
      ctx.lineWidth = 2.5;
      roundRect(ctx, x, y + 34, w, h - 34, 6);
      ctx.fill();
      ctx.stroke();

      // Classical dark-green & terracotta roof
      ctx.fillStyle = '#25523b';
      ctx.beginPath();
      ctx.moveTo(x - 6, y + 40);
      ctx.lineTo(x + 18, y + 8);
      ctx.lineTo(x + w - 18, y + 8);
      ctx.lineTo(x + w + 6, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Classical white pediment with 1822 green-and-gold rosette
      ctx.fillStyle = '#faf3e3';
      ctx.beginPath();
      ctx.moveTo(x + 30, y + 42);
      ctx.lineTo(x + w / 2, y + 12);
      ctx.lineTo(x + w - 30, y + 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1f613d';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 30, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#eab338';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 30, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Four white Doric columns
      ctx.fillStyle = '#fcf8ee';
      for (const cx of [x + 22, x + 52, x + w - 62, x + w - 32]) {
        ctx.fillRect(cx, y + 44, 10, h - 48);
      }

      // Assembly grand doorway
      ctx.fillStyle = '#452813';
      roundRect(ctx, x + w / 2 - 19, y + h - 46, 38, 46, 10);
      ctx.fill();
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Stone road milestone ("Ipiranga / SP") beside hall
      ctx.fillStyle = '#b7ae9c';
      ctx.strokeStyle = '#5d5446';
      ctx.lineWidth = 1.5;
      roundRect(ctx, x + w + 10, y + h - 32, 16, 28, 6);
      ctx.fill();
      ctx.stroke();
    } else if (id === 'real_biblioteca') {
      // Real Biblioteca (Neoclassical Royal Library of Rio de Janeiro)
      ctx.fillStyle = '#efe2c6';
      ctx.strokeStyle = '#5c462f';
      ctx.lineWidth = 2.5;
      roundRect(ctx, x, y + 30, w, h - 30, 6);
      ctx.fill();
      ctx.stroke();

      // Terracotta hipped roof
      ctx.fillStyle = '#9a4427';
      ctx.beginPath();
      ctx.moveTo(x - 6, y + 36);
      ctx.lineTo(x + 18, y + 5);
      ctx.lineTo(x + w - 18, y + 5);
      ctx.lineTo(x + w + 6, y + 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Neoclassical triangular library pediment with golden open-book medallion
      ctx.fillStyle = '#f9f1de';
      ctx.beginPath();
      ctx.moveTo(x + w / 2 - 36, y + 38);
      ctx.lineTo(x + w / 2, y + 11);
      ctx.lineTo(x + w / 2 + 36, y + 38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#eab338';
      ctx.fillRect(x + w / 2 - 8, y + 25, 7, 7);
      ctx.fillRect(x + w / 2 + 1, y + 25, 7, 7);

      // White neoclassical columns
      ctx.fillStyle = '#fbf6ea';
      for (const cx of [x + 16, x + 48, x + w - 56, x + w - 24]) {
        ctx.fillRect(cx, y + 40, 8, h - 44);
      }

      // Warm candlelit arched reading-room windows flanking the portal
      ctx.fillStyle = '#f2cc7a';
      ctx.strokeStyle = '#4e351e';
      ctx.lineWidth = 1.6;
      roundRect(ctx, x + 28, y + 48, 16, 26, 7);
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, x + w - 44, y + 48, 16, 26, 7);
      ctx.fill();
      ctx.stroke();

      // Central wooden library portal with brass trim
      ctx.fillStyle = '#4a2c15';
      roundRect(ctx, x + w / 2 - 17, y + h - 42, 34, 42, 9);
      ctx.fill();
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  }

  private drawCap3UrbanBorders(ctx: CanvasRenderingContext2D, time: number): void {
    for (let bx = 42; bx < WORLD_W; bx += 78) {
      this.drawTree(ctx, bx, 46, 1.0, time);
      if (bx < 710) this.drawTree(ctx, bx, WORLD_H - 42, 0.98, time);
    }
    for (let by = 112; by < WORLD_H - 70; by += 78) {
      this.drawTree(ctx, 42, by, 1.0, time);
      if (by < 510) this.drawTree(ctx, WORLD_W - 42, by, 1.0, time);
    }
  }

  private drawTropicalPalm(
    ctx: CanvasRenderingContext2D,
    tx: number,
    ty: number,
    scale: number,
    time: number
  ): void {
    const sway = Math.sin(time * 1.6 + tx * 0.03) * 2.2;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(scale, scale);

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.ellipse(6, 16, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tall slender Imperial Palm ringed trunk
    ctx.fillStyle = '#9a8c76';
    ctx.beginPath();
    ctx.moveTo(-4.5, 16);
    ctx.lineTo(-2.8 + sway * 0.3, -24);
    ctx.lineTo(2.8 + sway * 0.3, -24);
    ctx.lineTo(4.5, 16);
    ctx.closePath();
    ctx.fill();

    // Crownshaft
    ctx.fillStyle = '#2c6b42';
    ctx.fillRect(-3.2 + sway * 0.3, -31, 6.4, 9);

    // Radiating feathery palm fronds
    const frondAngles = [-2.6, -1.9, -1.1, -0.35, 0.35, 1.1, 1.9, 2.6];
    for (let i = 0; i < frondAngles.length; i++) {
      const ang = frondAngles[i] + Math.sin(time * 1.7 + i) * 0.05;
      const tipX = Math.cos(ang) * 24 + sway;
      const tipY = -30 + Math.sin(ang) * 16;
      ctx.strokeStyle = i % 2 === 0 ? '#1f5a36' : '#35804d';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sway * 0.3, -30);
      ctx.quadraticCurveTo(tipX * 0.65, -36 + Math.sin(ang) * 6, tipX, tipY);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ==================== CHAPTER 2 SPECIFIC ENVIRONMENT ====================
  private drawGoldRiverAndBridge(ctx: CanvasRenderingContext2D, time: number): void {
    const { x, w, bridgeTopY, bridgeBottomY } = CAP2_RIVER;

    // Flowing mountain stream gradient
    const riverGrad = ctx.createLinearGradient(x, 0, x + w, 0);
    riverGrad.addColorStop(0, '#1f546d');
    riverGrad.addColorStop(0.5, '#2b6f8c');
    riverGrad.addColorStop(1, '#1d4c63');
    ctx.fillStyle = riverGrad;
    ctx.fillRect(x, 0, w, WORLD_H);

    // Animated ripples & glittering alluvial gold flecks
    ctx.strokeStyle = 'rgba(220, 245, 255, 0.34)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) {
      const ry = ((time * 48 + i * 58) % (WORLD_H + 30)) - 15;
      const rx = x + 12 + ((i * 19) % (w - 24));
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + 18);
      ctx.stroke();
    }

    // Alluvial gold shimmer near the Lavra bank
    for (let i = 0; i < 10; i++) {
      const shimmer = 0.35 + 0.65 * Math.abs(Math.sin(time * 3.4 + i * 1.3));
      const gx = x + 8 + ((i * 17) % (w - 16));
      const gy = 160 + i * 24;
      ctx.fillStyle = `rgba(255, 218, 92, ${shimmer * 0.75})`;
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Panning bateias & wooden sluice resting in the shallows beside Lavra do Ribeirão
    const bx = x + 4;
    const by = 248;
    ctx.fillStyle = '#6e4522';
    ctx.strokeStyle = '#3b2210';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#eab338';
    ctx.beginPath();
    ctx.arc(bx, by, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#6e4522';
    ctx.beginPath();
    ctx.arc(bx + 6, by + 28, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Wooden bridge spanning the river
    const brX = x - 14;
    const brW = w + 28;
    const brH = bridgeBottomY - bridgeTopY;

    // Bridge shadow on water
    ctx.fillStyle = 'rgba(10, 24, 34, 0.36)';
    ctx.fillRect(brX + 4, bridgeTopY + 8, brW, brH);

    // Timber deck
    ctx.fillStyle = '#7d522c';
    ctx.fillRect(brX, bridgeTopY, brW, brH);
    ctx.strokeStyle = '#4a2e16';
    ctx.lineWidth = 2;
    for (let px = brX + 8; px < brX + brW; px += 12) {
      ctx.beginPath();
      ctx.moveTo(px, bridgeTopY);
      ctx.lineTo(px, bridgeBottomY);
      ctx.stroke();
    }
    ctx.strokeRect(brX, bridgeTopY, brW, brH);

    // Heavy wooden bridge railings & posts
    ctx.fillStyle = '#533319';
    ctx.fillRect(brX - 2, bridgeTopY - 4, brW + 4, 8);
    ctx.fillRect(brX - 2, bridgeBottomY - 4, brW + 4, 8);
    for (let px = brX + 4; px <= brX + brW - 4; px += 22) {
      ctx.fillStyle = '#3b2210';
      ctx.fillRect(px - 3, bridgeTopY - 6, 6, 11);
      ctx.fillRect(px - 3, bridgeBottomY - 5, 6, 11);
    }
  }

  private drawBaroqueChurch(ctx: CanvasRenderingContext2D, m: HistoricalMission): void {
    const { x, y, w, h } = m;

    // Ground shadow
    ctx.fillStyle = 'rgba(14, 12, 10, 0.28)';
    roundRect(ctx, x + 9, y + 12, w, h, 6);
    ctx.fill();

    // Stone adro steps
    ctx.fillStyle = '#9a8e78';
    ctx.fillRect(x + w / 2 - 28, y + h - 4, 56, 14);
    ctx.fillStyle = '#b4a892';
    ctx.fillRect(x + w / 2 - 24, y + h - 4, 48, 7);

    // Main whitewashed Baroque nave
    ctx.fillStyle = '#f8f0dc';
    ctx.strokeStyle = '#6e5232';
    ctx.lineWidth = 2.8;
    ctx.fillRect(x + 18, y + 32, w - 36, h - 32);
    ctx.strokeRect(x + 18, y + 32, w - 36, h - 32);

    // Curved Baroque pediment roof (frontão ondulado)
    ctx.fillStyle = '#f8f0dc';
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 36);
    ctx.quadraticCurveTo(x + w / 2, y - 6, x + w - 24, y + 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ochre soapstone trim & oculus medallion
    ctx.strokeStyle = '#c5994c';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 48, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#3d4f5c';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 48, 7, 0, Math.PI * 2);
    ctx.fill();

    // Twin rounded Minas Baroque bell towers (left & right)
    const drawTower = (tx: number) => {
      ctx.fillStyle = '#f4e8cd';
      ctx.strokeStyle = '#6e5232';
      ctx.lineWidth = 2.5;
      roundRect(ctx, tx, y + 16, 30, h - 16, 10);
      ctx.fill();
      ctx.stroke();

      // Domed cupola
      ctx.fillStyle = '#a2472b';
      ctx.beginPath();
      ctx.arc(tx + 15, y + 18, 15, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bell opening
      ctx.fillStyle = '#3b2413';
      roundRect(ctx, tx + 9, y + 34, 12, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#d4a135';
      ctx.beginPath();
      ctx.arc(tx + 15, y + 48, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Tower cross
      ctx.strokeStyle = '#2d1b0e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx + 15, y - 8);
      ctx.lineTo(tx + 15, y + 3);
      ctx.moveTo(tx + 10, y - 3);
      ctx.lineTo(tx + 20, y - 3);
      ctx.stroke();
    };

    drawTower(x);
    drawTower(x + w - 30);

    // Central pediment cross
    ctx.strokeStyle = '#c78d24';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y - 16);
    ctx.lineTo(x + w / 2, y + 6);
    ctx.moveTo(x + w / 2 - 7, y - 8);
    ctx.lineTo(x + w / 2 + 7, y - 8);
    ctx.stroke();

    // Ornate carved soapstone doorway
    ctx.fillStyle = '#b99d73';
    roundRect(ctx, x + w / 2 - 20, y + h - 46, 40, 46, 16);
    ctx.fill();
    ctx.fillStyle = '#57351b';
    roundRect(ctx, x + w / 2 - 14, y + h - 40, 28, 40, 12);
    ctx.fill();
  }

  private drawCap2Building(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    time: number
  ): void {
    const { x, y, w, h, id } = m;

    if (id === 'igreja_barroca') {
      this.drawBaroqueChurch(ctx, m);
      return;
    }

    // Drop shadow
    ctx.fillStyle = 'rgba(14, 12, 10, 0.3)';
    roundRect(ctx, x + 8, y + 11, w, h, 4);
    ctx.fill();

    if (id === 'lavra') {
      // Open-timber gold-washing shed & gravel mounds
      ctx.fillStyle = '#8b6a42';
      ctx.beginPath();
      ctx.ellipse(x + 26, y + h - 14, 24, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Timber walls & roof
      ctx.fillStyle = '#996a3a';
      ctx.strokeStyle = '#472c14';
      ctx.lineWidth = 2.8;
      ctx.fillRect(x, y + 26, w, h - 26);
      ctx.strokeRect(x, y + 26, w, h - 26);

      ctx.fillStyle = '#8d4728';
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 32);
      ctx.lineTo(x + 18, y);
      ctx.lineTo(x + w - 18, y);
      ctx.lineTo(x + w + 10, y + 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Wooden sluice trough & gold nuggets glinting
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(x + w - 44, y + 52, 34, 48);
      ctx.fillStyle = '#387e9e';
      ctx.fillRect(x + w - 38, y + 56, 22, 40);
      ctx.fillStyle = '#f5c857';
      ctx.beginPath();
      ctx.arc(x + w - 27, y + 72, 3, 0, Math.PI * 2);
      ctx.arc(x + w - 24, y + 84, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Doorway
      ctx.fillStyle = '#3c2412';
      roundRect(ctx, m.doorX - 15, y + h - 38, 30, 38, 4);
      ctx.fill();
      return;
    }

    if (id === 'fundicao') {
      // Fortified grey-stone Casa de Fundição
      ctx.fillStyle = '#b9b09e';
      ctx.strokeStyle = '#4a4338';
      ctx.lineWidth = 3;
      ctx.fillRect(x, y + 30, w, h - 30);
      ctx.strokeRect(x, y + 30, w, h - 30);

      // Corner stone quoins
      ctx.fillStyle = '#8b8272';
      for (let qy = y + 34; qy < y + h - 8; qy += 16) {
        ctx.fillRect(x + 2, qy, 10, 10);
        ctx.fillRect(x + w - 12, qy, 10, 10);
      }

      // Heavy terracotta roof
      ctx.fillStyle = '#7e3120';
      ctx.strokeStyle = '#472215';
      ctx.beginPath();
      ctx.moveTo(x - 9, y + 34);
      ctx.lineTo(x + 22, y);
      ctx.lineTo(x + w - 22, y);
      ctx.lineTo(x + w + 9, y + 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Smelting furnace chimney (emits smoke in engine.ts!)
      ctx.fillStyle = '#6f3222';
      ctx.strokeStyle = '#3a1a10';
      ctx.lineWidth = 2;
      ctx.fillRect(x + 24, y - 22, 22, 36);
      ctx.strokeRect(x + 24, y - 22, 22, 36);

      // Royal coat-of-arms medallion & barred fiscal windows
      ctx.fillStyle = '#eab338';
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 54, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const drawBarredWindow = (wx: number) => {
        ctx.fillStyle = '#2b241d';
        ctx.fillRect(wx, y + 50, 26, 26);
        ctx.strokeStyle = '#736a5c';
        ctx.lineWidth = 2;
        ctx.strokeRect(wx, y + 50, 26, 26);
        ctx.beginPath();
        ctx.moveTo(wx + 9, y + 50);
        ctx.lineTo(wx + 9, y + 76);
        ctx.moveTo(wx + 17, y + 50);
        ctx.lineTo(wx + 17, y + 76);
        ctx.stroke();
      };
      drawBarredWindow(x + 22);
      drawBarredWindow(x + w - 48);

      // Iron-studded oak door
      ctx.fillStyle = '#462b17';
      roundRect(ctx, m.doorX - 17, y + h - 42, 34, 42, 5);
      ctx.fill();
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(m.doorX - 13, y + h - 38, 26, 34);
      return;
    }

    if (id === 'encosta_serra') {
      // Rocky mountain cliffside + timber-shored mine entrance + quilombo refuge
      ctx.fillStyle = '#6f6556';
      ctx.strokeStyle = '#3e372d';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x - 10, y + h);
      ctx.lineTo(x + 4, y + 18);
      ctx.lineTo(x + w * 0.42, y - 4);
      ctx.lineTo(x + w * 0.88, y + 14);
      ctx.lineTo(x + w + 10, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Timber mine tunnel gallery on left side
      ctx.fillStyle = '#1b1410';
      roundRect(ctx, x + 16, y + h - 42, 36, 42, 6);
      ctx.fill();
      ctx.strokeStyle = '#7a4d26';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x + 14, y + h);
      ctx.lineTo(x + 14, y + h - 44);
      ctx.lineTo(x + 54, y + h - 44);
      ctx.lineTo(x + 54, y + h);
      ctx.stroke();

      // Concealed thatched quilombo shelter on right side
      ctx.fillStyle = '#7c512d';
      ctx.strokeStyle = '#3b2210';
      ctx.lineWidth = 2.2;
      ctx.fillRect(x + 68, y + 36, 62, h - 36);
      ctx.strokeRect(x + 68, y + 36, 62, h - 36);
      ctx.fillStyle = '#c49b4e';
      ctx.beginPath();
      ctx.moveTo(x + 60, y + 40);
      ctx.lineTo(x + 99, y + 14);
      ctx.lineTo(x + 138, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#28170b';
      ctx.fillRect(x + 88, y + h - 32, 22, 32);

      // Campfire beside trail
      const fx = x + w + 16;
      const fy = y + h - 10;
      const glow = ctx.createRadialGradient(fx, fy, 2, fx, fy, 24);
      glow.addColorStop(0, 'rgba(255, 166, 56, 0.52)');
      glow.addColorStop(1, 'rgba(255, 166, 56, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(fx, fy, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e86a24';
      ctx.beginPath();
      ctx.arc(fx, fy - 3, 4.8 + Math.sin(time * 10) * 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd566';
      ctx.beginPath();
      ctx.arc(fx, fy - 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // Praça do Arraial (sobado colonial) or Taberna da Vila
    const isTaberna = id === 'taberna';
    ctx.fillStyle = isTaberna ? '#dfc396' : '#f4e6c7';
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 3;
    ctx.fillRect(x, y + 30, w, h - 30);
    ctx.strokeRect(x, y + 30, w, h - 30);

    // Clay-tile roof
    ctx.fillStyle = isTaberna ? '#943c24' : '#a8442a';
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 34);
    ctx.lineTo(x + 20, y);
    ctx.lineTo(x + w - 20, y);
    ctx.lineTo(x + w + 9, y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (isTaberna) {
      // Warm candlelit mullioned windows
      const flicker = 0.8 + Math.sin(time * 7) * 0.12;
      ctx.fillStyle = `rgba(255, 206, 98, ${flicker})`;
      ctx.fillRect(x + 20, y + 52, 28, 24);
      ctx.fillRect(x + w - 48, y + 52, 28, 24);
      ctx.strokeStyle = '#4e2f16';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 20, y + 52, 28, 24);
      ctx.strokeRect(x + w - 48, y + 52, 28, 24);

      // Hanging wrought-iron tavern sign & oak barrel
      ctx.fillStyle = '#2d1b0e';
      ctx.fillRect(x + w - 34, y + h - 22, 20, 20);
      ctx.strokeStyle = '#7c5029';
      ctx.strokeRect(x + w - 34, y + h - 22, 20, 20);
    } else {
      // Praça do Arraial colonial shutters & tropeiro supply sacks
      ctx.fillStyle = '#235269';
      ctx.fillRect(x + 22, y + 48, 26, 28);
      ctx.fillRect(x + w - 48, y + 48, 26, 28);
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 22, y + 48, 26, 28);
      ctx.strokeRect(x + w - 48, y + 48, 26, 28);

      // Tropeiro trade bundles in front
      ctx.fillStyle = '#b98d52';
      roundRect(ctx, x + 16, y + h - 22, 24, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#996b38';
      ctx.fillRect(x + w - 42, y + h - 24, 24, 18);
      ctx.strokeRect(x + w - 42, y + h - 24, 24, 18);
    }

    // Timber doorway
    ctx.fillStyle = '#52321b';
    roundRect(ctx, m.doorX - 16, y + h - 40, 32, 40, 5);
    ctx.fill();
    ctx.fillStyle = '#eab338';
    ctx.beginPath();
    ctx.arc(m.doorX + 9, y + h - 18, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawSierraBorders(ctx: CanvasRenderingContext2D): void {
    for (let bx = 42; bx < WORLD_W; bx += 78) {
      this.drawRockOutcrop(ctx, bx, 52, 1.12);
      this.drawRockOutcrop(ctx, bx + 18, WORLD_H - 44, 1.1);
    }
    for (let by = 112; by < WORLD_H - 72; by += 80) {
      this.drawRockOutcrop(ctx, 44, by, 1.12);
      this.drawRockOutcrop(ctx, WORLD_W - 44, by, 1.12);
    }
  }

  private drawRockOutcrop(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    scale: number
  ): void {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(14, 12, 10, 0.28)';
    ctx.beginPath();
    ctx.ellipse(4, 16, 30, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Base crag
    ctx.fillStyle = '#5b5246';
    ctx.strokeStyle = '#363029';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-28, 12);
    ctx.lineTo(-18, -14);
    ctx.lineTo(4, -22);
    ctx.lineTo(24, -8);
    ctx.lineTo(28, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sunlit ironstone facet
    ctx.fillStyle = '#7c6e5c';
    ctx.beginPath();
    ctx.moveTo(-16, -12);
    ctx.lineTo(4, -20);
    ctx.lineTo(14, -4);
    ctx.lineTo(-8, 2);
    ctx.closePath();
    ctx.fill();

    // Subtle ochre mineral vein
    ctx.fillStyle = '#996a42';
    ctx.beginPath();
    ctx.moveTo(6, -12);
    ctx.lineTo(22, -6);
    ctx.lineTo(18, 6);
    ctx.lineTo(4, 2);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  private drawHighlandShrub(
    ctx: CanvasRenderingContext2D,
    sx: number,
    sy: number,
    scale: number,
    time: number
  ): void {
    const sway = Math.sin(time * 1.6 + sx * 0.04) * 1.4;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(3, 12, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4e351e';
    ctx.fillRect(-3, 0, 6, 12);

    ctx.fillStyle = '#3a5733';
    ctx.beginPath();
    ctx.arc(sway * 0.4, -4, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4f6d3d';
    ctx.beginPath();
    ctx.arc(-5 + sway * 0.7, -8, 12, 0, Math.PI * 2);
    ctx.fill();

    // Golden ipê-amarelo blossom hint on some Cerrado trees
    if (Math.floor(sx) % 2 === 0) {
      ctx.fillStyle = '#e8ba3a';
      ctx.beginPath();
      ctx.arc(5 + sway, -9, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ==================== CHAPTER 1 SPECIFIC ENVIRONMENT ====================
  private drawStreamAndCanefield(ctx: CanvasRenderingContext2D, time: number): void {
    const streamGrad = ctx.createLinearGradient(1052, 105, 1106, 310);
    streamGrad.addColorStop(0, '#2a6f8f');
    streamGrad.addColorStop(1, '#205975');
    ctx.fillStyle = streamGrad;
    roundRect(ctx, 1052, 102, 54, 212, 12);
    ctx.fill();

    ctx.strokeStyle = 'rgba(218, 246, 255, 0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const sy = 114 + ((time * 36 + i * 48) % 184);
      const sx = 1064 + (i % 2) * 18;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx, sy + 18);
      ctx.stroke();
    }

    const sway = Math.sin(time * 2.1) * 3;
    for (let ry = 342; ry < 458; ry += 16) {
      for (let rx = 1070; rx < 1158; rx += 14) {
        const localSway = Math.sin(time * 2.1 + rx * 0.06 + ry * 0.04) * 2.5;
        ctx.strokeStyle = '#3b6c29';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(rx, ry + 6);
        ctx.lineTo(rx + localSway, ry - 9);
        ctx.stroke();

        ctx.strokeStyle = '#6da649';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(rx + localSway, ry - 5);
        ctx.lineTo(rx + localSway + 5 + sway * 0.2, ry - 11);
        ctx.stroke();
      }
    }
  }

  private drawHarborAndCaravel(ctx: CanvasRenderingContext2D, time: number): void {
    const seaGrad = ctx.createLinearGradient(825, 690, WORLD_W, WORLD_H);
    seaGrad.addColorStop(0, '#235a76');
    seaGrad.addColorStop(0.55, '#1b4963');
    seaGrad.addColorStop(1, '#14384e');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(825, 692, WORLD_W - 825, WORLD_H - 692);

    const foamShift = Math.sin(time * 2.2) * 2.5;
    ctx.fillStyle = 'rgba(230, 245, 250, 0.28)';
    ctx.fillRect(825, 692 + foamShift, WORLD_W - 825, 5);

    ctx.strokeStyle = 'rgba(255, 244, 214, 0.24)';
    ctx.lineWidth = 2;
    for (let wy = 720; wy < WORLD_H - 18; wy += 36) {
      for (let wx = 845; wx < WORLD_W - 25; wx += 58) {
        const offset = Math.sin(time * 1.9 + wx * 0.04 + wy * 0.03) * 4;
        ctx.beginPath();
        ctx.arc(wx + (wy % 72 === 0 ? 18 : 0), wy + offset, 13, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
    }

    ctx.fillStyle = 'rgba(10, 22, 30, 0.35)';
    ctx.fillRect(956, 616, 72, 162);

    ctx.fillStyle = '#794f2b';
    ctx.fillRect(950, 610, 72, 164);

    ctx.strokeStyle = '#4d2f16';
    ctx.lineWidth = 2;
    for (let py = 620; py < 774; py += 13) {
      ctx.beginPath();
      ctx.moveTo(950, py);
      ctx.lineTo(1022, py);
      ctx.stroke();
    }
    ctx.strokeRect(950, 610, 72, 164);

    const bollards: Array<[number, number]> = [
      [956, 696],
      [1016, 696],
      [956, 764],
      [1016, 764],
    ];
    for (const [bx, by] of bollards) {
      ctx.fillStyle = '#3b2210';
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9c6e3f';
      ctx.beginPath();
      ctx.arc(bx - 1, by - 1, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    this.drawCaravel(ctx, 1110, 768, time);
  }

  private drawCaravel(ctx: CanvasRenderingContext2D, sx: number, sy: number, time: number): void {
    const bob = Math.sin(time * 1.8) * 3;
    const tilt = Math.sin(time * 1.4) * 0.025;

    ctx.save();
    ctx.translate(sx, sy + bob);
    ctx.rotate(tilt);

    ctx.fillStyle = 'rgba(8, 22, 32, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 25, 56, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#633c1e';
    ctx.strokeStyle = '#2d190b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-56, -2);
    ctx.lineTo(58, -2);
    ctx.lineTo(42, 24);
    ctx.lineTo(-42, 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#8b5a2f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-50, 8);
    ctx.lineTo(50, 8);
    ctx.stroke();

    ctx.fillStyle = '#754925';
    ctx.fillRect(-52, -16, 26, 15);
    ctx.strokeStyle = '#2d190b';
    ctx.strokeRect(-52, -16, 26, 15);
    ctx.fillStyle = '#f5c857';
    ctx.fillRect(-44, -12, 8, 6);

    ctx.strokeStyle = '#3b2413';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.lineTo(4, -66);
    ctx.stroke();

    const billow = 34 + Math.sin(time * 2.4) * 3;
    ctx.fillStyle = '#f7ebd0';
    ctx.strokeStyle = '#b49a6d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(4, -60);
    ctx.quadraticCurveTo(4 + billow, -36, 4, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#9e2e20';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(15, -42);
    ctx.lineTo(15, -26);
    ctx.moveTo(8, -34);
    ctx.lineTo(22, -34);
    ctx.stroke();

    ctx.fillStyle = '#b83724';
    ctx.beginPath();
    ctx.moveTo(4, -66);
    ctx.lineTo(18 + Math.sin(time * 4) * 2, -62);
    ctx.lineTo(4, -58);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  private drawFountain(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    time: number
  ): void {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.ellipse(x + 4, y + 6, radius + 3, radius, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7c705d';
    ctx.strokeStyle = '#4e4538';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#387e9e';
    ctx.beginPath();
    ctx.arc(x, y, radius - 6, 0, Math.PI * 2);
    ctx.fill();

    const ripple = (time * 12) % 13;
    ctx.strokeStyle = `rgba(205, 244, 255, ${1 - ripple / 13})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, 3 + ripple, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#9b8d76';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#cbf1ff';
    ctx.beginPath();
    ctx.arc(x, y, 2.5 + Math.sin(time * 6) * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawInteractionRing(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    state: RenderState
  ): void {
    const isDone = state.completedMissions.has(m.id);
    const isNear = state.nearbyMissionId === m.id;
    const pulse = Math.sin(state.time * 3.5) * 2.5;
    const radius = isNear ? 25 + pulse * 0.6 : 19;

    ctx.save();
    ctx.beginPath();
    ctx.arc(m.doorX, m.doorY + 14, radius, 0, Math.PI * 2);
    ctx.fillStyle = isDone
      ? 'rgba(43, 102, 73, 0.28)'
      : isNear
        ? 'rgba(234, 179, 56, 0.38)'
        : 'rgba(234, 179, 56, 0.16)';
    ctx.fill();

    ctx.lineWidth = isNear ? 2.5 : 1.75;
    ctx.strokeStyle = isDone ? '#66c997' : '#f5c857';
    ctx.setLineDash(isNear ? [] : [5, 4]);
    ctx.stroke();
    ctx.restore();
  }

  private drawChurch(ctx: CanvasRenderingContext2D, m: HistoricalMission): void {
    const { x, y, w, h } = m;

    ctx.fillStyle = 'rgba(12, 16, 12, 0.26)';
    roundRect(ctx, x + 9, y + 12, w, h, 4);
    ctx.fill();

    ctx.fillStyle = '#a99a80';
    ctx.fillRect(x + w / 2 - 22, y + h - 4, 44, 12);

    ctx.fillStyle = '#f5e9d0';
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 3;
    ctx.fillRect(x, y + 32, w, h - 32);
    ctx.strokeRect(x, y + 32, w, h - 32);

    ctx.fillStyle = '#d7c39d';
    ctx.fillRect(x + 6, y + 34, 10, h - 36);
    ctx.fillRect(x + w - 16, y + 34, 10, h - 36);

    ctx.fillStyle = '#9e3e24';
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 36);
    ctx.lineTo(x + w / 2, y + 2);
    ctx.lineTo(x + w + 8, y + 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f5e9d0';
    ctx.fillRect(x + w / 2 - 14, y - 14, 28, 22);
    ctx.strokeRect(x + w / 2 - 14, y - 14, 28, 22);
    ctx.fillStyle = '#b48735';
    ctx.beginPath();
    ctx.arc(x + w / 2, y - 2, 5, Math.PI, 0);
    ctx.lineTo(x + w / 2 + 6, y + 4);
    ctx.lineTo(x + w / 2 - 6, y + 4);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#2d1b0e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y - 30);
    ctx.lineTo(x + w / 2, y - 13);
    ctx.moveTo(x + w / 2 - 8, y - 23);
    ctx.lineTo(x + w / 2 + 8, y - 23);
    ctx.stroke();

    ctx.fillStyle = '#5c3a21';
    roundRect(ctx, x + w / 2 - 16, y + h - 42, 32, 42, 14);
    ctx.fill();
    ctx.fillStyle = '#3b2413';
    roundRect(ctx, x + 24, y + 54, 18, 26, 8);
    ctx.fill();
    roundRect(ctx, x + w - 42, y + 54, 18, 26, 8);
    ctx.fill();
  }

  private drawCap1Building(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    time: number
  ): void {
    const { x, y, w, h, id } = m;

    if (id === 'igreja_matriz') {
      this.drawChurch(ctx, m);
      return;
    }

    ctx.fillStyle = 'rgba(12, 16, 12, 0.28)';
    roundRect(ctx, x + 8, y + 11, w, h, 4);
    ctx.fill();

    if (id === 'quilombo') {
      ctx.fillStyle = '#56361c';
      ctx.strokeStyle = '#2d1a0b';
      ctx.lineWidth = 1.5;
      for (let sx = x - 10; sx <= x + w + 4; sx += 12) {
        ctx.fillRect(sx, y + h - 18, 8, 20);
        ctx.strokeRect(sx, y + h - 18, 8, 20);
      }

      ctx.fillStyle = '#7c512d';
      ctx.strokeStyle = '#3a220e';
      ctx.lineWidth = 3;
      ctx.fillRect(x, y + 24, w, h - 24);
      ctx.strokeRect(x, y + 24, w, h - 24);

      ctx.fillStyle = '#c49b4e';
      ctx.beginPath();
      ctx.moveTo(x - 12, y + 32);
      ctx.lineTo(x + w / 2, y - 2);
      ctx.lineTo(x + w + 12, y + 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#997434';
      ctx.lineWidth = 1.5;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(x + w / 2, y + 2);
        ctx.lineTo(x + w / 2 + i * 18, y + 31);
        ctx.stroke();
      }

      ctx.fillStyle = '#28170b';
      roundRect(ctx, x + w / 2 - 15, y + h - 34, 30, 34, 6);
      ctx.fill();

      const fireX = x + w + 18;
      const fireY = y + h - 8;
      const flicker = Math.sin(time * 11) * 2;
      const glow = ctx.createRadialGradient(fireX, fireY, 2, fireX, fireY, 24);
      glow.addColorStop(0, 'rgba(255, 166, 56, 0.52)');
      glow.addColorStop(1, 'rgba(255, 166, 56, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(fireX, fireY, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(fireX - 7, fireY - 2, 14, 4);
      ctx.fillStyle = '#e86a24';
      ctx.beginPath();
      ctx.arc(fireX, fireY - 3, 5 + flicker * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd566';
      ctx.beginPath();
      ctx.arc(fireX, fireY - 4, 2.8, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const wallColor =
      id === 'camara' ? '#f3e5c5' : id === 'porto' ? '#e0c69a' : id === 'engenho' ? '#e8cb99' : '#edd7ad';
    const roofColor =
      id === 'camara' ? '#873320' : id === 'porto' ? '#9a432b' : id === 'engenho' ? '#9c3e25' : '#ae452b';

    ctx.fillStyle = wallColor;
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 3;
    ctx.fillRect(x, y + 30, w, h - 30);
    ctx.strokeRect(x, y + 30, w, h - 30);

    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 34);
    ctx.lineTo(x + 20, y);
    ctx.lineTo(x + w - 20, y);
    ctx.lineTo(x + w + 9, y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 224, 175, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 22, y + 3);
    ctx.lineTo(x + w - 22, y + 3);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(65, 24, 12, 0.25)';
    ctx.lineWidth = 1.5;
    for (let tx = x + 16; tx < x + w - 12; tx += 18) {
      ctx.beginPath();
      ctx.moveTo(tx, y + 4);
      ctx.lineTo(tx, y + 32);
      ctx.stroke();
    }

    if (id === 'mercado') {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#b93f27' : '#f7e6bf';
        ctx.fillRect(x + 12 + i * 11, y + 48, 11, 18);
      }
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 12, y + 48, 66, 18);

      ctx.fillStyle = '#754925';
      ctx.beginPath();
      ctx.arc(x + w - 24, y + h - 16, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3b2413';
      ctx.stroke();

      ctx.fillStyle = '#d4a259';
      ctx.fillRect(x + 16, y + h - 22, 20, 14);
      ctx.strokeRect(x + 16, y + h - 22, 20, 14);
    } else if (id === 'engenho') {
      ctx.fillStyle = '#8b3722';
      ctx.strokeStyle = '#4c2013';
      ctx.lineWidth = 2;
      ctx.fillRect(x + 22, y - 22, 20, 36);
      ctx.strokeRect(x + 22, y - 22, 20, 36);
      ctx.fillStyle = '#5c2617';
      ctx.fillRect(x + 19, y - 24, 26, 6);

      ctx.save();
      ctx.translate(x + w + 16, y + 74);
      ctx.rotate(time * 1.4);
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      for (let a = 0; a < 4; a++) {
        const ang = (a * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * -20, Math.sin(ang) * -20);
        ctx.lineTo(Math.cos(ang) * 20, Math.sin(ang) * 20);
        ctx.stroke();
      }
      ctx.fillStyle = '#8b5a2f';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (id === 'camara') {
      ctx.fillStyle = '#eab338';
      ctx.strokeStyle = '#5c3a21';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 54, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#2d4739';
      ctx.fillRect(x + 20, y + 48, 26, 30);
      ctx.fillRect(x + w - 46, y + 48, 26, 30);
      ctx.strokeStyle = '#5c3a21';
      ctx.strokeRect(x + 20, y + 48, 26, 30);
      ctx.strokeRect(x + w - 46, y + 48, 26, 30);
    } else if (id === 'porto') {
      ctx.fillStyle = '#a0723b';
      ctx.strokeStyle = '#4e3115';
      ctx.lineWidth = 1.8;
      ctx.fillRect(x + 16, y + h - 28, 24, 22);
      ctx.strokeRect(x + 16, y + h - 28, 24, 22);
      ctx.fillRect(x + w - 42, y + h - 28, 24, 22);
      ctx.strokeRect(x + w - 42, y + h - 28, 24, 22);
      ctx.beginPath();
      ctx.moveTo(x + 16, y + h - 28);
      ctx.lineTo(x + 40, y + h - 6);
      ctx.moveTo(x + w - 42, y + h - 28);
      ctx.lineTo(x + w - 18, y + h - 6);
      ctx.stroke();
    }

    ctx.fillStyle = '#52321b';
    roundRect(ctx, m.doorX - 16, y + h - 40, 32, 40, 5);
    ctx.fill();
    ctx.fillStyle = '#eab338';
    ctx.beginPath();
    ctx.arc(m.doorX + 9, y + h - 18, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawLantern(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    time: number
  ): void {
    const pulse = 0.22 + Math.sin(time * 4 + x) * 0.04;
    const glow = ctx.createRadialGradient(x, y - 16, 2, x, y - 16, 32);
    glow.addColorStop(0, `rgba(255, 212, 112, ${pulse})`);
    glow.addColorStop(1, 'rgba(255, 212, 112, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 16, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2d1e14';
    ctx.fillRect(x - 2, y - 18, 4, 20);
    ctx.fillStyle = '#f6c859';
    ctx.fillRect(x - 4, y - 24, 8, 7);
    ctx.fillStyle = '#2d1e14';
    ctx.fillRect(x - 5, y - 26, 10, 3);
  }

  private drawNpc(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    state: RenderState
  ): void {
    const { npc, id } = m;
    const done = state.completedMissions.has(id);
    const isNear = state.nearbyMissionId === id;
    const bob = Math.sin(state.time * 2.4 + npc.x * 0.1) * 1.4;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.beginPath();
    ctx.ellipse(npc.x, npc.y + 13, 13, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = npc.coatColor;
    ctx.strokeStyle = 'rgba(20, 14, 10, 0.55)';
    ctx.lineWidth = 1.6;
    roundRect(ctx, npc.x - 10, npc.y - 6 + bob, 20, 19, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = npc.accentColor;
    ctx.fillRect(npc.x - 6, npc.y - 5 + bob, 12, 3.5);

    ctx.fillStyle = npc.skinTone;
    ctx.beginPath();
    ctx.arc(npc.x, npc.y - 13 + bob, 8.5, 0, Math.PI * 2);
    ctx.fill();

    const dx = state.playerX - npc.x;
    const lookX = isNear ? Math.max(-2.5, Math.min(2.5, dx * 0.04)) : 0;
    ctx.fillStyle = '#221508';
    ctx.fillRect(npc.x - 3.5 + lookX, npc.y - 14 + bob, 2, 2.3);
    ctx.fillRect(npc.x + 1.5 + lookX, npc.y - 14 + bob, 2, 2.3);

    // Distinct headwear per NPC
    ctx.fillStyle = npc.hatColor;
    if (id === 'quilombo' || id === 'praca_arraial' || id === 'largo_comercio') {
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16 + bob, 8.5, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 8, npc.y - 17 + bob, 16, 2.5);
    } else if (id === 'fundicao' || id === 'paco_real') {
      // Royal official powdered hair/wig + tricorn/bicorne
      ctx.fillStyle = '#eae2d2';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16 + bob, 9.2, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 12, npc.y - 22 + bob, 24, 4.5);
    } else if (id === 'imprensa_regia') {
      // Early 19th-century bonnet & ribbon
      ctx.fillStyle = '#3b2416';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16 + bob, 8.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 9, npc.y - 21 + bob, 18, 5);
      ctx.fillStyle = '#f3d9a4';
      ctx.fillRect(npc.x - 7, npc.y - 18 + bob, 14, 2);
    } else if (id === 'caminho_ipiranga') {
      // 1822 gentleman's tall top hat
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 11, npc.y - 21 + bob, 22, 3.5);
      ctx.fillRect(npc.x - 7, npc.y - 31 + bob, 14, 11);
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 7, npc.y - 23 + bob, 14, 2);
    } else if (id === 'real_biblioteca') {
      // Scholarly silver-flecked hair & brass-rimmed spectacles
      ctx.fillStyle = '#6a5d52';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16 + bob, 8.8, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(npc.x - 2.8 + lookX, npc.y - 13 + bob, 2.3, 0, Math.PI * 2);
      ctx.arc(npc.x + 2.8 + lookX, npc.y - 13 + bob, 2.3, 0, Math.PI * 2);
      ctx.stroke();
    } else if (id === 'encosta_serra') {
      // Natural curly crown
      ctx.fillStyle = '#261a12';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 17 + bob, 8.5, Math.PI, 0);
      ctx.fill();
    } else if (id === 'igreja_matriz') {
      // Padre Vicente: clerical biretta cap & subtle gold cross accent on cassock
      ctx.fillStyle = '#181417';
      ctx.fillRect(npc.x - 9, npc.y - 23 + bob, 18, 6);
      ctx.fillRect(npc.x - 10.5, npc.y - 18 + bob, 21, 2.5);
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(npc.x, npc.y + 1 + bob);
      ctx.lineTo(npc.x, npc.y + 8 + bob);
      ctx.moveTo(npc.x - 2.6, npc.y + 3.5 + bob);
      ctx.lineTo(npc.x + 2.6, npc.y + 3.5 + bob);
      ctx.stroke();
    } else if (id === 'igreja_barroca') {
      // Mestre Aleixo: dark artisan curls & warm sculpted headband/cap
      ctx.fillStyle = '#2b1b12';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16.5 + bob, 8.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 9.5, npc.y - 21 + bob, 19, 4.5);
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 8, npc.y - 18.5 + bob, 16, 1.8);
    } else if (id === 'uniao_iberica') {
      // Capitão Estevão: Iberian steel morion helmet with gold crest
      ctx.fillStyle = '#4e5864';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 17 + bob, 9.2, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#2d343d';
      ctx.fillRect(npc.x - 11.5, npc.y - 19 + bob, 23, 3.2);
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 1.6, npc.y - 28 + bob, 3.2, 8);
    } else if (id === 'recife_holandes') {
      // Mestre Hendrik: broad-brimmed Dutch felt hat with orange band
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 12.5, npc.y - 21 + bob, 25, 4);
      ctx.fillRect(npc.x - 7.5, npc.y - 29 + bob, 15, 9);
      ctx.fillStyle = '#e88c30';
      ctx.fillRect(npc.x - 7.5, npc.y - 22.5 + bob, 15, 2.2);
    } else if (id === 'missao_jesuitica') {
      // Padre Gaspar: Jesuit clerical biretta & cross
      ctx.fillStyle = '#181417';
      ctx.fillRect(npc.x - 9, npc.y - 23 + bob, 18, 6);
      ctx.fillRect(npc.x - 10.5, npc.y - 18 + bob, 21, 2.5);
      ctx.strokeStyle = '#eab338';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(npc.x, npc.y + 1 + bob);
      ctx.lineTo(npc.x, npc.y + 8 + bob);
      ctx.moveTo(npc.x - 2.6, npc.y + 3.5 + bob);
      ctx.lineTo(npc.x + 2.6, npc.y + 3.5 + bob);
      ctx.stroke();
    } else if (id === 'curral_fluvial') {
      // Vaqueiro Teodoro: rounded leather sertão hat (chapéu de couro)
      ctx.fillStyle = '#6e3d18';
      ctx.beginPath();
      ctx.ellipse(npc.x, npc.y - 19 + bob, 12.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 20 + bob, 7.5, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#d9a441';
      ctx.fillRect(npc.x - 7, npc.y - 21 + bob, 14, 1.8);
    } else if (id === 'marco_fronteira') {
      // Cartógrafo Gusmão: 1750 diplomatic tricorn hat with gold trim
      ctx.fillStyle = '#eae2d2';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16 + bob, 8.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 12, npc.y - 22 + bob, 24, 4.5);
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 11, npc.y - 22 + bob, 22, 1.5);
    } else if (id === 'beckman') {
      // Mercador Matias: 17th-century colonial flat merchant cap
      ctx.fillStyle = npc.hatColor;
      ctx.beginPath();
      ctx.ellipse(npc.x, npc.y - 19 + bob, 11.5, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 19.5 + bob, 7.2, Math.PI, 0);
      ctx.fill();
    } else if (id === 'emboabas' || id === 'vila_rica') {
      // Minerador Bento & Tropeiro Filipe: wide-brim Minas felt hat with gold band
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 12.5, npc.y - 21 + bob, 25, 4);
      ctx.fillRect(npc.x - 7.5, npc.y - 28 + bob, 15, 8);
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 7.5, npc.y - 22.5 + bob, 15, 2);
    } else if (id === 'mascates') {
      // Comerciante Artur: 1710 Recife merchant tricorn with gold trim
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 12, npc.y - 22 + bob, 24, 4.5);
      ctx.fillRect(npc.x - 7, npc.y - 27 + bob, 14, 6);
      ctx.fillStyle = '#eab338';
      ctx.fillRect(npc.x - 11, npc.y - 22 + bob, 22, 1.5);
    } else if (id === 'inconfidencia') {
      // Bacharel Cláudio: 18th-century powdered jurist wig & dark tricorn
      ctx.fillStyle = '#e8dfd0';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16 + bob, 9.1, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 11.5, npc.y - 22 + bob, 23, 4.2);
    } else if (id === 'conjuracao_baiana') {
      // Mestre Lucas: dark curls & tailored green-gold artisan cap
      ctx.fillStyle = '#24150e';
      ctx.beginPath();
      ctx.arc(npc.x, npc.y - 16.5 + bob, 8.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = npc.hatColor;
      ctx.fillRect(npc.x - 9.5, npc.y - 21 + bob, 19, 4.5);
      ctx.fillStyle = '#f3cf6b';
      ctx.fillRect(npc.x - 8, npc.y - 18.5 + bob, 16, 1.8);
    } else {
      ctx.fillRect(npc.x - 11.5, npc.y - 21 + bob, 23, 4);
      ctx.fillRect(npc.x - 7, npc.y - 27 + bob, 14, 7);
    }

    const badgeY = npc.y - 39 + bob + (isNear ? -2 : 0);
    ctx.fillStyle = done ? '#1f543b' : '#eab338';
    ctx.strokeStyle = '#241608';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(npc.x, badgeY, isNear ? 10.5 : 9.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = done ? '#f7e8c8' : '#241608';
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(done ? '✓' : '!', npc.x, badgeY + 0.5);

    if (state.showGameplayOverlays) {
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      const tw = ctx.measureText(npc.name).width + 12;
      ctx.fillStyle = 'rgba(24, 18, 16, 0.86)';
      roundRect(ctx, npc.x - tw / 2, npc.y + 18, tw, 18, 5);
      ctx.fill();
      ctx.fillStyle = '#f7e8c8';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(npc.name, npc.x, npc.y + 30.5);
    }
  }

  private drawPlayer(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const { playerX: x, playerY: y, playerMoving, walkTimer, playerFacing } = state;
    const bob = playerMoving ? Math.abs(Math.sin(walkTimer)) * 3.4 : Math.sin(state.time * 2.6) * 0.6;
    const step = playerMoving ? Math.sin(walkTimer) * 4 : 0;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 13.5, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3b2413';
    ctx.fillRect(x - 7, y + 6 + step * 0.45, 5, 8);
    ctx.fillRect(x + 2, y + 6 - step * 0.45, 5, 8);

    ctx.fillStyle = '#8b572a';
    ctx.fillRect(x + (playerFacing === 'left' ? -13 : 8), y - 2 - bob, 5, 9);

    ctx.fillStyle = '#21543d';
    ctx.strokeStyle = '#122c1f';
    ctx.lineWidth = 2;
    roundRect(ctx, x - 11, y - 8 - bob, 22, 18, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#eab338';
    ctx.fillRect(x - 10, y + 2 - bob, 20, 3);

    ctx.fillStyle = '#e9c094';
    ctx.beginPath();
    ctx.arc(x, y - 15 - bob, 9, 0, Math.PI * 2);
    ctx.fill();

    if (playerFacing !== 'up') {
      const ox = playerFacing === 'left' ? -3 : playerFacing === 'right' ? 3 : 0;
      ctx.fillStyle = '#241608';
      ctx.fillRect(x - 4 + ox, y - 16 - bob, 2.2, 2.6);
      ctx.fillRect(x + 1.8 + ox, y - 16 - bob, 2.2, 2.6);
    }

    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(x - 13.5, y - 23 - bob, 27, 4.5);
    ctx.fillStyle = '#794d2c';
    ctx.fillRect(x - 8, y - 29.5 - bob, 16, 7);
    ctx.fillStyle = '#eab338';
    ctx.fillRect(x - 8, y - 24.5 - bob, 16, 1.8);
  }

  private drawForestBorders(ctx: CanvasRenderingContext2D, time: number): void {
    for (let bx = 38; bx < WORLD_W; bx += 74) {
      this.drawTree(ctx, bx, 52, 1.08, time);
      if (bx < 805) this.drawTree(ctx, bx, WORLD_H - 44, 1.06, time);
    }
    for (let by = 114; by < WORLD_H - 70; by += 76) {
      this.drawTree(ctx, 44, by, 1.08, time);
      if (by < 670) this.drawTree(ctx, WORLD_W - 44, by, 1.08, time);
    }
  }

  private drawTree(
    ctx: CanvasRenderingContext2D,
    tx: number,
    ty: number,
    scale: number,
    time: number
  ): void {
    const sway = Math.sin(time * 1.4 + tx * 0.03 + ty * 0.02) * 1.6;

    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.ellipse(5, 18, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4e331c';
    ctx.fillRect(-5, 0, 10, 18);

    ctx.fillStyle = '#183c2a';
    ctx.beginPath();
    ctx.arc(sway * 0.4, -6, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#23523b';
    ctx.beginPath();
    ctx.arc(-6 + sway * 0.7, -11, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#346e50';
    ctx.beginPath();
    ctx.arc(7 + sway, -14, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  private drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]): void {
    for (const p of particles) {
      if (!p.active) continue;
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.kind === 'sparkle') {
        ctx.translate(p.x, p.y);
        ctx.rotate(alpha * 2.5);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.kind === 'smoke' ? 1.5 - alpha * 0.5 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawCreatures(
    ctx: CanvasRenderingContext2D,
    creatures: AmbientCreature[],
    time: number
  ): void {
    for (const cr of creatures) {
      ctx.save();
      ctx.translate(cr.x, cr.y);
      if (cr.kind === 'bird') {
        const wing = Math.sin(time * 7 + cr.phase) * 5;
        ctx.strokeStyle = 'rgba(255, 248, 232, 0.72)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-7, wing);
        ctx.quadraticCurveTo(-3, -3, 0, 0);
        ctx.quadraticCurveTo(3, -3, 7, wing);
        ctx.stroke();
      } else {
        const flap = Math.abs(Math.sin(time * 11 + cr.phase)) * 3.5 + 1;
        ctx.fillStyle = cr.color;
        ctx.beginPath();
        ctx.ellipse(-2.5, 0, flap, 2.2, -0.3, 0, Math.PI * 2);
        ctx.ellipse(2.5, 0, flap, 2.2, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawBuildingLabel(
    ctx: CanvasRenderingContext2D,
    m: HistoricalMission,
    done: boolean
  ): void {
    const text = `${done ? '✓ ' : ''}${m.shortLabel}`;
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    const padX = 11;
    const w = ctx.measureText(text).width + padX * 2;
    const lx = m.x + m.w / 2 - w / 2;
    const ly =
      m.id === 'igreja_matriz'
        ? m.y - 54
        : m.id === 'igreja_barroca'
          ? m.y - 42
          : m.id === 'missao_jesuitica'
            ? m.y - 46
            : m.id === 'marco_fronteira'
              ? m.y - 36
              : m.y - 28;

    ctx.fillStyle = done ? 'rgba(31, 84, 59, 0.94)' : 'rgba(24, 18, 16, 0.9)';
    ctx.strokeStyle = done ? '#66c997' : '#eab338';
    ctx.lineWidth = 1.6;
    roundRect(ctx, lx, ly, w, 22, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f7e8c8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, m.x + m.w / 2, ly + 11.5);
    ctx.textBaseline = 'alphabetic';
  }

  private drawFloatingTexts(ctx: CanvasRenderingContext2D, texts: FloatingText[]): void {
    for (const ft of texts) {
      const alpha = Math.min(1, (ft.life / ft.maxLife) * 1.4);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = '700 15px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#181210';
      ctx.fillText(ft.text, ft.x + 1.5, ft.y + 1.5);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  private drawOffscreenWayfinders(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const { cameraX, cameraY, zoom, cssW, cssH, chapter } = state;
    const pad = 28;
    const missions = CHAPTERS[chapter].missions;

    for (const m of missions) {
      if (state.completedMissions.has(m.id)) continue;
      const sx = (m.doorX - cameraX) * zoom;
      const sy = (m.doorY - cameraY) * zoom;
      if (sx >= 24 && sx <= cssW - 24 && sy >= 64 && sy <= cssH - 24) continue;

      const cx = cssW / 2;
      const cy = cssH / 2;
      const angle = Math.atan2(sy - cy, sx - cx);
      const ex = Math.max(pad, Math.min(cssW - pad, sx));
      const ey = Math.max(68, Math.min(cssH - pad, sy));

      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(angle);
      ctx.fillStyle = '#eab338';
      ctx.strokeStyle = '#181210';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, -6);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-6, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawMinimap(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const { cssW, minimapCollapsed, chapter } = state;
    const { x: mx, y: my, w: mw, h: mh } = getMinimapBounds(cssW, minimapCollapsed);
    const isNarrow = cssW < 640;

    ctx.save();
    ctx.fillStyle = 'rgba(24, 18, 16, 0.86)';
    ctx.strokeStyle = '#754e2c';
    ctx.lineWidth = 1.8;
    roundRect(ctx, mx, my, mw, mh, 8);
    ctx.fill();
    ctx.stroke();

    if (minimapCollapsed) {
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#f5dfb2';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Mapa +', mx + mw / 2, my + mh / 2 + 0.5);
      ctx.restore();
      return;
    }

    const sx = mw / WORLD_W;
    const sy = mh / WORLD_H;

    if (chapter === 'cap1') {
      ctx.fillStyle = 'rgba(200, 180, 142, 0.35)';
      ctx.fillRect(mx + 518 * sx, my + 342 * sy, 244 * sx, 150 * sy);
      ctx.fillStyle = 'rgba(35, 90, 118, 0.78)';
      ctx.fillRect(mx + 825 * sx, my + 692 * sy, (WORLD_W - 825) * sx, (WORLD_H - 692) * sy);
    } else if (chapter === 'cap2') {
      // Chapter 2 (Expansão): Navigable river + 2 bridges + Eastern Atlantic coast
      ctx.fillStyle = 'rgba(35, 112, 144, 0.84)';
      ctx.fillRect(mx + 2, my + EXPANSAO_RIVER.y * sy, (EXPANSAO_RIVER.coastX - 2) * sx, EXPANSAO_RIVER.h * sy);
      ctx.fillRect(mx + EXPANSAO_RIVER.coastX * sx, my + 2, (WORLD_W - EXPANSAO_RIVER.coastX) * sx, mh - 4);
      ctx.fillStyle = '#9c6e3f';
      ctx.fillRect(
        mx + EXPANSAO_RIVER.westBridgeLeft * sx,
        my + (EXPANSAO_RIVER.y - 6) * sy,
        (EXPANSAO_RIVER.westBridgeRight - EXPANSAO_RIVER.westBridgeLeft) * sx,
        (EXPANSAO_RIVER.h + 12) * sy
      );
      ctx.fillRect(
        mx + EXPANSAO_RIVER.eastBridgeLeft * sx,
        my + (EXPANSAO_RIVER.y - 6) * sy,
        (EXPANSAO_RIVER.eastBridgeRight - EXPANSAO_RIVER.eastBridgeLeft) * sx,
        (EXPANSAO_RIVER.h + 12) * sy
      );
    } else if (chapter === 'cap3') {
      // Rio Aurífero + Bridge + Praça do Arraial on Chapter 3 minimap
      ctx.fillStyle = 'rgba(43, 111, 140, 0.82)';
      ctx.fillRect(mx + CAP2_RIVER.x * sx, my + 2, CAP2_RIVER.w * sx, mh - 4);
      ctx.fillStyle = '#9c6e3f';
      ctx.fillRect(
        mx + (CAP2_RIVER.x - 10) * sx,
        my + CAP2_RIVER.bridgeTopY * sy,
        (CAP2_RIVER.w + 20) * sx,
        (CAP2_RIVER.bridgeBottomY - CAP2_RIVER.bridgeTopY) * sy
      );
      ctx.fillStyle = 'rgba(188, 176, 151, 0.38)';
      ctx.fillRect(mx + 576 * sx, my + 336 * sy, 256 * sx, 152 * sy);
    } else if (chapter === 'cap4') {
      // Chapter 4 (Revoltas): Vertical stone canal + 2 stone bridges + Praça Central
      ctx.fillStyle = 'rgba(38, 108, 138, 0.84)';
      ctx.fillRect(mx + REVOLTAS_CANAL.x * sx, my + 2, REVOLTAS_CANAL.w * sx, mh - 4);
      ctx.fillStyle = '#b4a386';
      ctx.fillRect(
        mx + (REVOLTAS_CANAL.x - 10) * sx,
        my + REVOLTAS_CANAL.northBridgeTop * sy,
        (REVOLTAS_CANAL.w + 20) * sx,
        (REVOLTAS_CANAL.northBridgeBottom - REVOLTAS_CANAL.northBridgeTop) * sy
      );
      ctx.fillRect(
        mx + (REVOLTAS_CANAL.x - 10) * sx,
        my + REVOLTAS_CANAL.southBridgeTop * sy,
        (REVOLTAS_CANAL.w + 20) * sx,
        (REVOLTAS_CANAL.southBridgeBottom - REVOLTAS_CANAL.southBridgeTop) * sy
      );
      ctx.fillStyle = 'rgba(204, 188, 154, 0.44)';
      ctx.fillRect(mx + 418 * sx, my + 342 * sy, 260 * sx, 160 * sy);
    } else {
      // Guanabara Bay (SE + South waterfront) + Praça do Paço Real on Chapter 5 minimap
      ctx.fillStyle = 'rgba(28, 102, 134, 0.84)';
      ctx.fillRect(mx + 960 * sx, my + 560 * sy, (WORLD_W - 960) * sx, (WORLD_H - 560) * sy);
      ctx.fillRect(mx + 740 * sx, my + 745 * sy, (WORLD_W - 740) * sx, (WORLD_H - 745) * sy);
      ctx.fillStyle = 'rgba(207, 196, 172, 0.42)';
      ctx.fillRect(mx + 472 * sx, my + 318 * sy, 336 * sx, 174 * sy);
    }

    const missions = CHAPTERS[chapter].missions;
    const dotRadius = isNarrow ? 2.8 : 3.6;
    for (const m of missions) {
      const done = state.completedMissions.has(m.id);
      ctx.fillStyle = done ? '#66c997' : '#eab338';
      ctx.beginPath();
      ctx.arc(mx + m.doorX * sx, my + m.doorY * sy, dotRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#181210';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(mx + state.playerX * sx, my + state.playerY * sy, isNarrow ? 3.1 : 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 9px "IBM Plex Mono", monospace';
    ctx.fillStyle = 'rgba(247, 232, 200, 0.75)';
    ctx.textAlign = 'left';
    ctx.fillText('N', mx + 6, my + 12);

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(245, 200, 87, 0.85)';
    ctx.fillText('−', mx + mw - 6, my + 12);
    ctx.restore();
  }
}

function roundRect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
