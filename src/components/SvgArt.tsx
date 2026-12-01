import React from 'react';
import type { AchievementId, MissionId, QuizMedalId } from '../game/types';

export const TitleLockupSvg: React.FC = () => (
  <svg
    viewBox="0 0 480 124"
    className="w-full max-w-[440px] h-auto"
    role="img"
    aria-label="Missão História — Brasil Colonial"
  >
    <defs>
      <linearGradient id="goldLeaf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffe49e" />
        <stop offset="52%" stopColor="#eab338" />
        <stop offset="100%" stopColor="#b87e1b" />
      </linearGradient>
    </defs>

    {/* Cartographic Compass Rose Emblem on left */}
    <g transform="translate(46, 56)">
      <circle cx="0" cy="0" r="34" fill="#231a15" stroke="#8b5e2c" strokeWidth="1.8" />
      <circle cx="0" cy="0" r="28" fill="none" stroke="#eab338" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.65" />
      {/* Minor diagonal points */}
      <polygon points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4" fill="#6b4520" transform="rotate(45)" />
      {/* Major cardinal compass needle */}
      <polygon points="0,-27 5,-5 0,0" fill="#ffe49e" />
      <polygon points="0,-27 -5,-5 0,0" fill="#c78d24" />
      <polygon points="27,0 5,5 0,0" fill="#c78d24" />
      <polygon points="27,0 5,-5 0,0" fill="#ffe49e" />
      <polygon points="0,27 5,5 0,0" fill="#c78d24" />
      <polygon points="0,27 -5,5 0,0" fill="#ffe49e" />
      <polygon points="-27,0 -5,5 0,0" fill="#ffe49e" />
      <polygon points="-27,0 -5,-5 0,0" fill="#c78d24" />
      <circle cx="0" cy="0" r="4" fill="#181210" stroke="#eab338" strokeWidth="1.5" />
    </g>

    {/* Title Display Wordmark */}
    <text
      x="98"
      y="56"
      fill="url(#goldLeaf)"
      fontFamily="Fraunces, Georgia, serif"
      fontWeight="700"
      fontSize="44"
      letterSpacing="-0.5"
    >
      Missão História
    </text>

    {/* Cartographic Rule & Subtitle */}
    <line x1="100" y1="71" x2="454" y2="71" stroke="#8b5e2c" strokeWidth="1.2" opacity="0.75" />
    <polygon points="98,71 104,67 110,71 104,75" fill="#eab338" />
    <polygon points="446,71 452,67 458,71 452,75" fill="#eab338" />

    <text
      x="100"
      y="99"
      fill="#f5dfb2"
      fontFamily="Fraunces, Georgia, serif"
      fontWeight="600"
      fontSize="21"
      letterSpacing="0.4"
    >
      Brasil Colonial · Séculos XVI–XIX
    </text>
  </svg>
);

export const NpcPortraitSvg: React.FC<{ missionId: MissionId; className?: string }> = ({
  missionId,
  className = 'w-20 h-20',
}) => {
  switch (missionId) {
    case 'mercado':
      // Bento — Mercador da Vila
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#32231a" />
          {/* Striped awning hint */}
          <rect x="0" y="0" width="96" height="16" fill="#9c3b24" opacity="0.55" />
          <rect x="16" y="0" width="16" height="16" fill="#f2d6a0" opacity="0.35" />
          <rect x="48" y="0" width="16" height="16" fill="#f2d6a0" opacity="0.35" />
          <rect x="80" y="0" width="16" height="16" fill="#f2d6a0" opacity="0.35" />
          {/* Merchant coat & linen collar */}
          <path d="M16 96 C18 68 32 62 48 62 C64 62 78 68 80 96 Z" fill="#8d5324" />
          <path d="M38 62 L48 75 L58 62 Z" fill="#f6e7c4" />
          {/* Head & beard */}
          <circle cx="48" cy="43" r="17" fill="#e5b98e" />
          <path d="M32 45 C32 57 40 62 48 62 C56 62 64 57 64 45 C58 51 38 51 32 45 Z" fill="#52331b" />
          <circle cx="42" cy="41" r="2" fill="#241608" />
          <circle cx="54" cy="41" r="2" fill="#241608" />
          {/* Merchant flat cap */}
          <ellipse cx="48" cy="28" rx="22" ry="6" fill="#4c2c14" />
          <path d="M32 28 C33 17 63 17 64 28 Z" fill="#633b1d" />
          {/* Ledger scroll in corner */}
          <rect x="66" y="68" width="18" height="22" rx="3" fill="#f3d9a4" stroke="#5c3a21" strokeWidth="2" />
        </svg>
      );

    case 'engenho':
      // Mestre João — Mestre de Açúcar
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2f2419" />
          {/* Copper cauldron glow behind */}
          <circle cx="76" cy="26" r="22" fill="#b46726" opacity="0.28" />
          {/* Linen shirt & leather work apron */}
          <path d="M16 96 C18 68 32 62 48 62 C64 62 78 68 80 96 Z" fill="#d9be8b" />
          <path d="M32 64 L64 64 L68 96 L28 96 Z" fill="#6e4522" />
          {/* Head & weathered mustache */}
          <circle cx="48" cy="43" r="17" fill="#dcad7e" />
          <path d="M39 50 Q48 46 57 50 Q48 55 39 50 Z" fill="#5e3e23" />
          <circle cx="42" cy="41" r="2" fill="#241608" />
          <circle cx="54" cy="41" r="2" fill="#241608" />
          {/* Wide colonial straw/felt hat */}
          <ellipse cx="48" cy="27" rx="27" ry="6.5" fill="#9c733a" stroke="#5c3a21" strokeWidth="1.5" />
          <path d="M33 27 L37 15 L59 15 L63 27 Z" fill="#b68948" stroke="#5c3a21" strokeWidth="1.5" />
          <rect x="35" y="23" width="26" height="3.5" fill="#4f2f16" />
        </svg>
      );

    case 'porto':
      // Capitão Afonso — Fiscal do Porto
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#182a3b" />
          {/* Distant mast & sea horizon */}
          <line x1="76" y1="8" x2="76" y2="54" stroke="#70899f" strokeWidth="2.5" opacity="0.5" />
          <path d="M76 14 Q90 26 76 40 Z" fill="#f2e4c4" opacity="0.35" />
          {/* Navy inspector coat with gold buttons */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#1e3959" />
          <path d="M40 61 L48 76 L56 61 Z" fill="#f3e5c7" />
          <circle cx="37" cy="76" r="2.2" fill="#eab338" />
          <circle cx="59" cy="76" r="2.2" fill="#eab338" />
          <circle cx="37" cy="86" r="2.2" fill="#eab338" />
          <circle cx="59" cy="86" r="2.2" fill="#eab338" />
          {/* Head */}
          <circle cx="48" cy="43" r="16.5" fill="#e1b488" />
          <circle cx="42" cy="41" r="2" fill="#1b140d" />
          <circle cx="54" cy="41" r="2" fill="#1b140d" />
          <path d="M42 50 Q48 53 54 50" stroke="#4c2e16" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Captain tricorn-style hat */}
          <path d="M22 30 Q48 16 74 30 L64 16 Q48 11 32 16 Z" fill="#132336" stroke="#eab338" strokeWidth="1.2" />
        </svg>
      );

    case 'camara':
      // Escrivão Mateus — Escrivão da Câmara
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2a2028" />
          {/* Archway background */}
          <path d="M18 96 L18 32 A30 30 0 0 1 78 32 L78 96 Z" fill="#3a2d38" opacity="0.65" />
          {/* Dark scholar's doublet & white collar */}
          <path d="M16 96 C19 68 32 62 48 62 C64 62 77 68 80 96 Z" fill="#2f2330" />
          <path d="M35 62 L48 74 L61 62 L58 72 L48 76 L38 72 Z" fill="#f7ebd0" />
          {/* Head & spectacles */}
          <circle cx="48" cy="43" r="16.5" fill="#e7be96" />
          <circle cx="42" cy="41" r="4.5" fill="none" stroke="#c89a38" strokeWidth="1.5" />
          <circle cx="54" cy="41" r="4.5" fill="none" stroke="#c89a38" strokeWidth="1.5" />
          <line x1="46.5" y1="41" x2="49.5" y2="41" stroke="#c89a38" strokeWidth="1.5" />
          <circle cx="42" cy="41" r="1.6" fill="#241608" />
          <circle cx="54" cy="41" r="1.6" fill="#241608" />
          {/* Scholar cap */}
          <path d="M31 32 C31 18 65 18 65 32 Z" fill="#1d151e" />
          {/* Feather quill */}
          <path d="M74 84 L84 44 C78 48 72 58 72 72 Z" fill="#f5e6c5" />
          <line x1="72" y1="88" x2="83" y2="46" stroke="#8b5a2b" strokeWidth="1.6" />
        </svg>
      );

    case 'quilombo':
      // Dandara — Guia Quilombola
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#183426" />
          {/* Atlantic forest foliage silhouette */}
          <circle cx="16" cy="24" r="18" fill="#25543c" opacity="0.7" />
          <circle cx="82" cy="20" r="20" fill="#25543c" opacity="0.65" />
          {/* Emerald & gold woven cloth wrap */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#22593f" />
          <path d="M26 70 Q48 80 70 70 L72 78 Q48 88 24 78 Z" fill="#eab338" opacity="0.85" />
          {/* Dignified face */}
          <circle cx="48" cy="44" r="16.5" fill="#7c4c2b" />
          <circle cx="42" cy="42" r="2" fill="#1c1108" />
          <circle cx="54" cy="42" r="2" fill="#1c1108" />
          <path d="M43 51 Q48 54 53 51" stroke="#3c2110" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Golden ochre headwrap */}
          <path d="M29 37 C29 17 67 17 67 37 C58 31 38 31 29 37 Z" fill="#c77f2b" />
          <path d="M31 33 Q48 25 65 33" stroke="#f5cf6b" strokeWidth="2.5" fill="none" />
          <circle cx="48" cy="24" r="5" fill="#eab338" />
        </svg>
      );

    case 'igreja_matriz':
      // Padre Vicente — Pároco da Vila Colonial
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#231c21" />
          {/* Colonial stone church arch & warm candle glow */}
          <path d="M18 96 L18 34 A30 30 0 0 1 78 34 L78 96 Z" fill="#362c32" opacity="0.65" />
          <circle cx="77" cy="24" r="14" fill="#f3c562" opacity="0.22" />
          {/* Black clerical cassock, white collar & golden pendant cross */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#1f1b22" />
          <rect x="41" y="61" width="14" height="5.5" rx="1.5" fill="#f8eed7" />
          <line x1="48" y1="71" x2="48" y2="85" stroke="#eab338" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="43" y1="76" x2="53" y2="76" stroke="#eab338" strokeWidth="2.4" strokeLinecap="round" />
          {/* Gentle mature face */}
          <circle cx="48" cy="43" r="16.5" fill="#e5be96" />
          <path d="M33 47 C35 57 41 61 48 61 C55 61 61 57 63 47 C57 52 39 52 33 47 Z" fill="#635347" opacity="0.72" />
          <circle cx="42" cy="41" r="2" fill="#20140a" />
          <circle cx="54" cy="41" r="2" fill="#20140a" />
          <path d="M43 50 Q48 53 53 50" stroke="#4c321d" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          {/* Clerical biretta cap */}
          <path d="M29 31 L34 17 Q48 13 62 17 L67 31 Z" fill="#171319" stroke="#3a303e" strokeWidth="1.2" />
          <rect x="28" y="29" width="40" height="4" rx="1.5" fill="#26202a" />
          {/* Parish register book */}
          <rect x="65" y="68" width="19" height="22" rx="2.5" fill="#6e3c1f" stroke="#2c180b" strokeWidth="1.5" />
          <line x1="74.5" y1="74" x2="74.5" y2="84" stroke="#eab338" strokeWidth="1.8" />
          <line x1="71" y1="78" x2="78" y2="78" stroke="#eab338" strokeWidth="1.8" />
        </svg>
      );

    // =========================================================================
    // CAPÍTULO 2 — EXPANSÃO, INVASÕES E INTERIORIZAÇÃO (1580–1750)
    // =========================================================================
    case 'uniao_iberica':
      // Capitão Estevão — Oficial de Guarda Costeira
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#231c20" />
          {/* Coastal fort battlements & sea horizon */}
          <rect x="0" y="54" width="96" height="42" fill="#1d445d" opacity="0.45" />
          <path d="M0 32 H18 V44 H32 V32 H48 V44 H96 V58 H0 Z" fill="#473f38" opacity="0.55" />
          {/* Crimson Iberian officer doublet & steel breastplate accent */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#6b2520" />
          <path d="M36 62 L48 80 L60 62 Z" fill="#8f98a3" opacity="0.88" />
          <path d="M40 61 L48 69 L56 61 Z" fill="#f7ebd0" />
          <line x1="32" y1="75" x2="64" y2="85" stroke="#eab338" strokeWidth="3.2" />
          {/* Weathered commander face */}
          <circle cx="48" cy="44" r="16.5" fill="#e2b68a" />
          <path d="M38 51 Q48 48 58 51 Q48 56 38 51 Z" fill="#462b16" />
          <circle cx="42" cy="42" r="2" fill="#1e1309" />
          <circle cx="54" cy="42" r="2" fill="#1e1309" />
          {/* Steel Iberian morion helmet with gold crest */}
          <path d="M22 33 Q48 24 74 33 L67 24 Q48 7 29 24 Z" fill="#5b6673" stroke="#2c333b" strokeWidth="1.5" />
          <path d="M45 11 Q48 5 51 11 L50 26 H46 Z" fill="#eab338" />
        </svg>
      );

    case 'recife_holandes':
      // Mestre Hendrik — Construtor no Recife Holandês
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#1b2938" />
          {/* Dutch stepped-gable silhouette behind */}
          <path d="M62 62 V28 H68 V22 H74 V16 H82 V22 H88 V28 H94 V62 Z" fill="#8d462e" opacity="0.55" />
          {/* Navy Dutch coat, wide white collar & orange sash */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#233b54" />
          <path d="M33 62 L48 76 L63 62 L58 72 L48 75 L38 72 Z" fill="#f8eed7" />
          <path d="M28 74 L68 88 L64 96 L24 82 Z" fill="#e88c30" opacity="0.9" />
          {/* Head & Dutch goatee */}
          <circle cx="48" cy="43" r="16.5" fill="#e8c29d" />
          <path d="M41 53 Q48 61 55 53 Q48 56 41 53 Z" fill="#6b4b2a" />
          <circle cx="42" cy="41" r="2" fill="#1c140d" />
          <circle cx="54" cy="41" r="2" fill="#1c140d" />
          {/* Broad-brimmed 17th-century Dutch felt hat */}
          <ellipse cx="48" cy="27" rx="27" ry="6" fill="#1a2838" />
          <path d="M32 27 L36 12 L60 12 L64 27 Z" fill="#23364b" />
          <rect x="34" y="22.5" width="28" height="3.5" fill="#e88c30" />
        </svg>
      );

    case 'acampamento_sertanista':
      // Guia Bartolomeu — Sertanista de Piratininga
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#272119" />
          {/* Warm campfire glow */}
          <circle cx="78" cy="78" r="26" fill="#d96b1f" opacity="0.28" />
          {/* Padded leather gibão jacket & linen shirt */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#6f4b28" />
          <path d="M38 61 L48 76 L58 61 Z" fill="#e9d8b5" />
          <line x1="30" y1="64" x2="66" y2="92" stroke="#3c2410" strokeWidth="4.5" />
          {/* Rugged bearded face */}
          <circle cx="48" cy="43" r="16.5" fill="#d7a677" />
          <path d="M32 45 C33 57 40 62 48 62 C56 62 63 57 64 45 C58 51 38 51 32 45 Z" fill="#462d18" />
          <circle cx="42" cy="41" r="2" fill="#211408" />
          <circle cx="54" cy="41" r="2" fill="#211408" />
          {/* Weathered wide-brim leather sertanista hat */}
          <ellipse cx="48" cy="27" rx="28" ry="6.5" fill="#3b2513" />
          <path d="M31 27 L37 14 L59 14 L65 27 Z" fill="#52331b" />
          <rect x="35" y="23" width="26" height="3" fill="#d9b574" />
        </svg>
      );

    case 'missao_jesuitica':
      // Padre Gaspar — Missionário da Redução
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#261f1d" />
          {/* Sandstone missionary bell-gable silhouette */}
          <path d="M62 64 V24 L76 12 L90 24 V64 Z" fill="#8f5838" opacity="0.45" />
          <line x1="76" y1="6" x2="76" y2="14" stroke="#eab338" strokeWidth="2" opacity="0.7" />
          {/* Black Jesuit cassock & white collar */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#231e21" />
          <rect x="41" y="61" width="14" height="5.5" rx="1.5" fill="#f7ebd2" />
          <line x1="48" y1="71" x2="48" y2="85" stroke="#eab338" strokeWidth="2.3" strokeLinecap="round" />
          <line x1="43" y1="76" x2="53" y2="76" stroke="#eab338" strokeWidth="2.3" strokeLinecap="round" />
          {/* Thoughtful face */}
          <circle cx="48" cy="43" r="16.5" fill="#e3ba92" />
          <circle cx="42" cy="41" r="2" fill="#1e1309" />
          <circle cx="54" cy="41" r="2" fill="#1e1309" />
          <path d="M43 50 Q48 53 53 50" stroke="#53351d" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          {/* Jesuit biretta cap */}
          <path d="M30 31 L35 17 Q48 13 61 17 L66 31 Z" fill="#191518" />
          <rect x="29" y="29" width="38" height="4" rx="1.5" fill="#2a2328" />
          {/* Rolled mission map/letter */}
          <rect x="65" y="70" width="18" height="20" rx="2.5" fill="#f3d9a4" stroke="#5c3a21" strokeWidth="1.6" />
        </svg>
      );

    case 'curral_fluvial':
      // Vaqueiro Teodoro — Trabalhador do Sertão
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2c2218" />
          {/* Sertão sun & river band */}
          <circle cx="76" cy="24" r="14" fill="#eab338" opacity="0.28" />
          <rect x="0" y="62" width="96" height="34" fill="#27607c" opacity="0.35" />
          {/* Leather vaqueiro jibão vest */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#8f5327" />
          <path d="M38 61 L48 77 L58 61 Z" fill="#efe0bc" />
          <path d="M26 70 H70" stroke="#593215" strokeWidth="2.4" opacity="0.7" />
          {/* Sun-tanned sertanejo face */}
          <circle cx="48" cy="44" r="16.5" fill="#b87e4e" />
          <circle cx="42" cy="42" r="2" fill="#1b1108" />
          <circle cx="54" cy="42" r="2" fill="#1b1108" />
          <path d="M42 51 Q48 54 54 51" stroke="#472611" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Iconic northeastern leather chapéu de couro */}
          <ellipse cx="48" cy="28" rx="26" ry="7" fill="#6b3c18" stroke="#3c200b" strokeWidth="1.5" />
          <path d="M31 28 C33 13 63 13 65 28 Z" fill="#824b21" stroke="#3c200b" strokeWidth="1.4" />
          <path d="M34 25 Q48 21 62 25" stroke="#eab338" strokeWidth="2.2" fill="none" />
        </svg>
      );

    case 'marco_fronteira':
      // Cartógrafo Gusmão — Demarcador Régio de 1750
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#1d2832" />
          {/* Boundary obelisk silhouette in backdrop */}
          <polygon points="72,66 75,18 79,10 83,18 86,66" fill="#cfc6b0" opacity="0.45" />
          {/* Diplomatic blue-slate tailcoat & lace cravat */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#243b4a" />
          <path d="M39 61 L48 79 L57 61 Z" fill="#faf0d7" />
          <circle cx="36" cy="76" r="2.2" fill="#eab338" />
          <circle cx="60" cy="76" r="2.2" fill="#eab338" />
          {/* Head & powdered hair */}
          <circle cx="48" cy="43" r="16.5" fill="#e5be96" />
          <path d="M31 35 C30 22 66 22 65 35 C58 29 38 29 31 35 Z" fill="#e5dfd2" />
          <circle cx="42" cy="42" r="2" fill="#1b140d" />
          <circle cx="54" cy="42" r="2" fill="#1b140d" />
          <path d="M43 51 Q48 53 53 51" stroke="#5a3b20" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* 1750 royal tricorn hat */}
          <path d="M20 30 Q48 13 76 30 L64 15 Q48 9 32 15 Z" fill="#182733" stroke="#eab338" strokeWidth="1.4" />
          {/* Brass compass/map roll */}
          <circle cx="74" cy="80" r="9" fill="#f3d9a4" stroke="#7c562c" strokeWidth="1.6" />
          <polygon points="74,73 76,80 74,87 72,80" fill="#243b4a" />
        </svg>
      );

    // =========================================================================
    // CAPÍTULO 3 — ARRAIAL MINERADOR (SÉCULO XVIII)
    // =========================================================================
    case 'lavra':
      // Mestre Antônio — Faiscador do Ribeirão
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#23323a" />
          {/* Highland peaks & golden river shimmer */}
          <path d="M0 54 L26 24 L54 46 L78 22 L96 48 L96 96 L0 96 Z" fill="#324650" opacity="0.7" />
          <rect x="0" y="64" width="96" height="32" fill="#2b647d" opacity="0.45" />
          {/* Leather miner vest & shirt */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#7d4f28" />
          <path d="M38 61 L48 76 L58 61 Z" fill="#e9d8b5" />
          {/* Head & rugged beard */}
          <circle cx="48" cy="43" r="16.5" fill="#d9a878" />
          <path d="M33 46 C34 57 41 61 48 61 C55 61 62 57 63 46 C57 52 39 52 33 46 Z" fill="#4f331c" />
          <circle cx="42" cy="41" r="2" fill="#241608" />
          <circle cx="54" cy="41" r="2" fill="#241608" />
          {/* Wide felt bandeirante hat */}
          <ellipse cx="48" cy="27" rx="28" ry="6.5" fill="#462a14" stroke="#241608" strokeWidth="1.2" />
          <path d="M31 27 L36 14 L60 14 L65 27 Z" fill="#5e3a1e" />
          <rect x="34" y="23" width="28" height="3.2" fill="#eab338" />
          {/* Wooden gold pan (bateia) with glint */}
          <ellipse cx="75" cy="82" rx="14" ry="6" fill="#6b4220" stroke="#3c220e" strokeWidth="1.6" />
          <circle cx="74" cy="82" r="2.6" fill="#ffd95a" />
          <circle cx="79" cy="81" r="1.6" fill="#ffe999" />
        </svg>
      );

    case 'fundicao':
      // Intendente Barros — Intendente das Minas
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#241c1a" />
          {/* Furnace warm glow in background */}
          <circle cx="80" cy="30" r="24" fill="#d96b1f" opacity="0.28" />
          {/* Royal fiscal navy/gold coat */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#1e3148" />
          <path d="M39 61 L48 77 L57 61 Z" fill="#f7ebd2" />
          <line x1="34" y1="73" x2="41" y2="73" stroke="#eab338" strokeWidth="2.2" />
          <line x1="55" y1="73" x2="62" y2="73" stroke="#eab338" strokeWidth="2.2" />
          <line x1="33" y1="82" x2="41" y2="82" stroke="#eab338" strokeWidth="2.2" />
          <line x1="55" y1="82" x2="63" y2="82" stroke="#eab338" strokeWidth="2.2" />
          {/* Stern face */}
          <circle cx="48" cy="43" r="16.5" fill="#e5bc92" />
          <line x1="38" y1="37" x2="45" y2="38.5" stroke="#47301b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="58" y1="37" x2="51" y2="38.5" stroke="#47301b" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="42" cy="42" r="2" fill="#1b140d" />
          <circle cx="54" cy="42" r="2" fill="#1b140d" />
          <line x1="43" y1="51" x2="53" y2="51" stroke="#5a381d" strokeWidth="2" strokeLinecap="round" />
          {/* 18th-century royal tricorn hat */}
          <path d="M20 30 Q48 14 76 30 L64 15 Q48 10 32 15 Z" fill="#152233" stroke="#eab338" strokeWidth="1.4" />
          {/* Sealed gold bar icon */}
          <polygon points="65,86 71,76 85,76 89,86" fill="#eab338" stroke="#7a4e13" strokeWidth="1.4" />
        </svg>
      );

    case 'praca_arraial':
      // Clara — Comerciante e Artífice do Arraial
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2e2124" />
          {/* Baroque bell tower silhouette in background */}
          <rect x="68" y="20" width="18" height="44" fill="#4b383c" opacity="0.65" />
          <path d="M67 20 Q77 8 87 20 Z" fill="#634b50" opacity="0.7" />
          <rect x="74" y="28" width="6" height="10" rx="3" fill="#2e2124" opacity="0.8" />
          {/* Burgundy colonial shawl & cream blouse */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#7a2e3a" />
          <path d="M33 63 Q48 75 63 63 L66 73 Q48 84 30 73 Z" fill="#f5cf6b" opacity="0.88" />
          <path d="M40 61 L48 70 L56 61 Z" fill="#f8ecd4" />
          {/* Head & warm expression */}
          <circle cx="48" cy="43" r="16.5" fill="#c68e5e" />
          <circle cx="42" cy="41" r="2" fill="#1f130a" />
          <circle cx="54" cy="41" r="2" fill="#1f130a" />
          <path d="M43 50 Q48 54 53 50" stroke="#532d17" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Hair & colonial embroidered kerchief */}
          <path d="M30 39 C30 18 66 18 66 39 C58 30 38 30 30 39 Z" fill="#2f1c14" />
          <path d="M33 30 Q48 20 63 30" stroke="#f5cf6b" strokeWidth="2.4" fill="none" />
          <circle cx="31" cy="47" r="2.2" fill="#eab338" />
          <circle cx="65" cy="47" r="2.2" fill="#eab338" />
        </svg>
      );

    case 'encosta_serra':
      // Benedito — Guardião da Serra
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#1e2d23" />
          {/* Minas sierra ridge silhouette */}
          <path d="M0 58 L28 28 L56 48 L82 24 L96 42 L96 96 L0 96 Z" fill="#2c4434" opacity="0.8" />
          {/* Forest green tunic & golden ochre sash */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#36563c" />
          <path d="M32 63 L64 88 L56 96 L26 70 Z" fill="#d9a441" opacity="0.9" />
          {/* Dignified face */}
          <circle cx="48" cy="44" r="16.5" fill="#754626" />
          <circle cx="42" cy="42" r="2" fill="#1c1108" />
          <circle cx="54" cy="42" r="2" fill="#1c1108" />
          <path d="M43 51 Q48 53.5 53 51" stroke="#361d0e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Woven highland hat */}
          <ellipse cx="48" cy="28" rx="25" ry="6" fill="#8b6233" stroke="#4a2f15" strokeWidth="1.4" />
          <path d="M34 28 C35 16 61 16 62 28 Z" fill="#a67943" stroke="#4a2f15" strokeWidth="1.2" />
          <rect x="35" y="24" width="26" height="3" fill="#2d4a34" />
        </svg>
      );

    case 'taberna':
      // Poeta Tomás — Letrado da Vila
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#261b24" />
          {/* Warm candlelight halo */}
          <circle cx="78" cy="34" r="20" fill="#f3b642" opacity="0.24" />
          {/* Plum 18th-century coat & white ruffled cravat */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#3d2838" />
          <path d="M41 61 L48 79 L55 61 Z" fill="#f7ebd2" />
          <path d="M43 68 Q48 72 53 68" stroke="#cbb894" strokeWidth="1.4" fill="none" />
          {/* Head & thoughtful expression */}
          <circle cx="48" cy="43" r="16.5" fill="#e6be96" />
          <circle cx="42" cy="41" r="2" fill="#241608" />
          <circle cx="54" cy="41" r="2" fill="#241608" />
          <path d="M43 50 Q48 52 53 50" stroke="#5e3d21" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* 18th-century styled hair & dark hat */}
          <path d="M29 38 C28 19 68 19 67 38 C60 28 36 28 29 38 Z" fill="#3c2d2a" />
          {/* Enlightenment notebook & quill */}
          <rect x="64" y="66" width="20" height="24" rx="2.5" fill="#f4dfb3" stroke="#5c3a21" strokeWidth="1.8" />
          <line x1="68" y1="73" x2="80" y2="73" stroke="#5c3a21" strokeWidth="1.4" />
          <line x1="68" y1="79" x2="78" y2="79" stroke="#5c3a21" strokeWidth="1.4" />
          <path d="M77 68 L86 42 C81 46 76 54 76 64 Z" fill="#fff6df" />
        </svg>
      );

    case 'igreja_barroca':
      // Mestre Aleixo — Entalhador e Artífice do Barroco Mineiro
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#281d18" />
          {/* Gilded Baroque scroll motif & soapstone arch backdrop */}
          <path d="M16 96 L16 32 Q48 8 80 32 L80 96 Z" fill="#3d2c22" opacity="0.65" />
          <circle cx="76" cy="24" r="14" fill="#eab338" opacity="0.22" />
          {/* Linen artisan shirt & sculpted leather apron */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#e8d8b8" />
          <path d="M31 64 L65 64 L69 96 L27 96 Z" fill="#6a4323" />
          <path d="M35 68 Q48 76 61 68" stroke="#eab338" strokeWidth="1.8" fill="none" opacity="0.85" />
          {/* Dignified Afro-descendant artisan face */}
          <circle cx="48" cy="44" r="16.5" fill="#9a643c" />
          <circle cx="42" cy="42" r="2" fill="#1c1108" />
          <circle cx="54" cy="42" r="2" fill="#1c1108" />
          <path d="M43 51 Q48 54 53 51" stroke="#472814" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Dark curly hair & ochre artisan cap */}
          <path d="M29 38 C29 19 67 19 67 38 C59 30 37 30 29 38 Z" fill="#2a1911" />
          <path d="M31 28 Q48 16 65 28 L62 32 Q48 23 34 32 Z" fill="#7c4a21" stroke="#eab338" strokeWidth="1.3" />
          {/* Woodcarver's chisel & golden talha accent */}
          <line x1="68" y1="88" x2="82" y2="58" stroke="#c89e5a" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="80,62 85,52 86,58" fill="#d9dfe6" />
        </svg>
      );

    // =========================================================================
    // CAPÍTULO 3 — RIO DE JANEIRO JOANINO (1808–1822)
    // =========================================================================
    case 'cais_porto':
      // Mestre Joaquim — Barqueiro do Cais
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#172c3c" />
          {/* Guanabara Bay horizon & merchant sails */}
          <rect x="0" y="58" width="96" height="38" fill="#1e5472" opacity="0.55" />
          <line x1="76" y1="12" x2="76" y2="54" stroke="#9db2c4" strokeWidth="2.2" opacity="0.55" />
          <path d="M76 16 Q90 28 76 42 Z" fill="#f7eed9" opacity="0.4" />
          {/* Sailor jacket & striped vest */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#254a66" />
          <path d="M38 61 L48 77 L58 61 Z" fill="#f4e6c6" />
          <line x1="41" y1="68" x2="55" y2="68" stroke="#1d3850" strokeWidth="1.6" />
          <line x1="44" y1="73" x2="52" y2="73" stroke="#1d3850" strokeWidth="1.6" />
          {/* Weathered friendly face */}
          <circle cx="48" cy="43" r="16.5" fill="#d6a476" />
          <path d="M35 49 C37 58 43 61 48 61 C53 61 59 58 61 49 C55 53 41 53 35 49 Z" fill="#593c23" />
          <circle cx="42" cy="41" r="2" fill="#1e1309" />
          <circle cx="54" cy="41" r="2" fill="#1e1309" />
          {/* Sailor flat tarpaulin hat */}
          <ellipse cx="48" cy="27" rx="25" ry="5.5" fill="#1a2f40" stroke="#eab338" strokeWidth="1.2" />
          <path d="M32 27 L35 16 L61 16 L64 27 Z" fill="#223d54" />
          <rect x="34" y="23" width="28" height="3" fill="#eab338" />
        </svg>
      );

    case 'paco_real':
      // Conselheiro Duarte — Oficial da Coroa no Paço
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#222331" />
          {/* Palace neoclassical pediment hint */}
          <polygon points="10,48 48,14 86,48" fill="#3a3b4e" opacity="0.5" />
          {/* Royal court blue/gold tailcoat & high collar */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#1f334d" />
          <path d="M40 61 L48 79 L56 61 Z" fill="#fbf2dd" />
          <rect x="27" y="64" width="12" height="5" rx="2" fill="#eab338" />
          <rect x="57" y="64" width="12" height="5" rx="2" fill="#eab338" />
          <circle cx="37" cy="80" r="2.2" fill="#eab338" />
          <circle cx="59" cy="80" r="2.2" fill="#eab338" />
          {/* Head & powdered sideburns */}
          <circle cx="48" cy="43" r="16.5" fill="#e6be94" />
          <path d="M31 35 C30 22 66 22 65 35 C58 29 38 29 31 35 Z" fill="#e5dfd2" />
          <circle cx="42" cy="42" r="2" fill="#1b140d" />
          <circle cx="54" cy="42" r="2" fill="#1b140d" />
          <path d="M43 51 Q48 53 53 51" stroke="#5a3b20" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* 19th-century court bicorne hat */}
          <path d="M19 30 Q48 11 77 30 L66 15 Q48 8 30 15 Z" fill="#132133" stroke="#eab338" strokeWidth="1.5" />
        </svg>
      );

    case 'imprensa_regia':
      // Dona Mariana — Tipógrafa da Corte
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2d1f26" />
          {/* Broadsheet paper glow behind */}
          <rect x="64" y="14" width="22" height="28" rx="2" fill="#f5e3be" opacity="0.28" />
          {/* Burgundy print-shop dress & cream fichu shawl */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#5b2b39" />
          <path d="M34 62 L48 77 L62 62 L58 74 L48 80 L38 74 Z" fill="#f6e7c7" />
          {/* Expressive face */}
          <circle cx="48" cy="43" r="16.5" fill="#dfaf85" />
          <circle cx="42" cy="41" r="2" fill="#21140b" />
          <circle cx="54" cy="41" r="2" fill="#21140b" />
          <path d="M43 50 Q48 53.5 53 50" stroke="#5c3521" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* 19th-century upswept hair & bonnet */}
          <path d="M30 40 C30 18 66 18 66 40 C58 31 38 31 30 40 Z" fill="#3a2216" />
          <path d="M31 28 Q48 14 65 28 L61 32 Q48 22 35 32 Z" fill="#7c3747" stroke="#f3d9a4" strokeWidth="1.4" />
          {/* Printed gazette broadsheet in hand */}
          <rect x="64" y="66" width="20" height="24" rx="2" fill="#f7e7c2" stroke="#5c3a21" strokeWidth="1.6" />
          <line x1="68" y1="73" x2="80" y2="73" stroke="#5c3a21" strokeWidth="1.6" />
          <line x1="68" y1="78" x2="78" y2="78" stroke="#7c562c" strokeWidth="1.2" />
          <line x1="68" y1="83" x2="80" y2="83" stroke="#7c562c" strokeWidth="1.2" />
        </svg>
      );

    case 'largo_comercio':
      // Luísa — Negra de Ganho e Quitandeira
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2e2119" />
          {/* Market awning & warm sunlight */}
          <rect x="0" y="0" width="96" height="16" fill="#a83424" opacity="0.52" />
          <rect x="20" y="0" width="20" height="16" fill="#f7e5bc" opacity="0.32" />
          <rect x="60" y="0" width="20" height="16" fill="#f7e5bc" opacity="0.32" />
          {/* Terracotta dress & golden pano-da-costa shawl */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#8c3b2b" />
          <path d="M26 68 Q48 80 70 68 L72 78 Q48 89 24 78 Z" fill="#f5cf6b" opacity="0.92" />
          <path d="M39 61 L48 69 L57 61 Z" fill="#faf0d7" />
          {/* Dignified face */}
          <circle cx="48" cy="44" r="16.5" fill="#6f4122" />
          <circle cx="42" cy="42" r="2" fill="#1a1008" />
          <circle cx="54" cy="42" r="2" fill="#1a1008" />
          <path d="M43 51 Q48 54 53 51" stroke="#361d0d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="31" cy="48" r="2.3" fill="#eab338" />
          <circle cx="65" cy="48" r="2.3" fill="#eab338" />
          {/* Traditional braided golden headwrap (turbante) */}
          <path d="M28 38 C28 16 68 16 68 38 C58 31 38 31 28 38 Z" fill="#d99a2b" />
          <path d="M31 31 Q48 22 65 31" stroke="#ffe599" strokeWidth="2.4" fill="none" />
          <circle cx="48" cy="22" r="5.5" fill="#eab338" />
        </svg>
      );

    case 'caminho_ipiranga':
      // Deputado Silveira — Articulador Político de 1822
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#192c23" />
          {/* Imperial green & gold ceremonial sash hint in backdrop */}
          <path d="M64 0 L96 0 L96 96 L78 96 Z" fill="#23543b" opacity="0.5" />
          {/* Forest-green 1822 tailcoat & white cravat */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#224536" />
          <path d="M40 61 L48 79 L56 61 Z" fill="#faf0d7" />
          {/* Green-and-gold 1822 independence cockade on lapel */}
          <circle cx="34" cy="75" r="4.5" fill="#1f613d" stroke="#eab338" strokeWidth="1.6" />
          {/* Determined face */}
          <circle cx="48" cy="44" r="16.5" fill="#e2b78d" />
          <circle cx="42" cy="42" r="2" fill="#1b140d" />
          <circle cx="54" cy="42" r="2" fill="#1b140d" />
          <path d="M42 51 Q48 53 54 51" stroke="#5a3b20" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Tall 1822 gentleman's top hat */}
          <ellipse cx="48" cy="28" rx="24" ry="5" fill="#1a241f" />
          <rect x="33" y="10" width="30" height="18" rx="2" fill="#212e27" stroke="#111815" strokeWidth="1.2" />
          <rect x="33" y="23" width="30" height="3.5" fill="#eab338" />
        </svg>
      );

    case 'real_biblioteca':
      // Bibliotecário Lourenço — Guardião do Acervo Régio
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#271d17" />
          {/* Royal Library wooden shelves & leather-bound book spines */}
          <rect x="8" y="12" width="80" height="4" fill="#4f3623" />
          <rect x="8" y="34" width="80" height="4" fill="#4f3623" />
          <rect x="12" y="16" width="6" height="18" fill="#7d2b24" opacity="0.72" />
          <rect x="19" y="18" width="5" height="16" fill="#284c3b" opacity="0.72" />
          <rect x="25" y="15" width="6" height="19" fill="#8b6226" opacity="0.72" />
          <rect x="68" y="16" width="6" height="18" fill="#244263" opacity="0.72" />
          <rect x="75" y="18" width="6" height="16" fill="#7d2b24" opacity="0.72" />
          <rect x="82" y="15" width="5" height="19" fill="#9c7233" opacity="0.72" />
          {/* Warm scholarly brown coat & cream cravat */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#3f2e21" />
          <path d="M40 61 L48 79 L56 61 Z" fill="#f7ebd2" />
          <path d="M43 68 Q48 72 53 68" stroke="#cbb894" strokeWidth="1.4" fill="none" />
          {/* Head, silver-flecked combed hair & gentle scholarly smile */}
          <circle cx="48" cy="43" r="16.5" fill="#e5be96" />
          <path d="M30 39 C29 20 67 20 66 39 C59 29 37 29 30 39 Z" fill="#6a5d52" />
          <path d="M34 27 Q48 22 62 27" stroke="#b8aea0" strokeWidth="1.8" fill="none" />
          {/* Brass-rimmed spectacles */}
          <circle cx="41.5" cy="42" r="4.4" fill="rgba(255,248,228,0.22)" stroke="#eab338" strokeWidth="1.5" />
          <circle cx="54.5" cy="42" r="4.4" fill="rgba(255,248,228,0.22)" stroke="#eab338" strokeWidth="1.5" />
          <line x1="45.9" y1="42" x2="50.1" y2="42" stroke="#eab338" strokeWidth="1.4" />
          <circle cx="41.5" cy="42" r="1.6" fill="#21140b" />
          <circle cx="54.5" cy="42" r="1.6" fill="#21140b" />
          <path d="M43 51 Q48 54 53 51" stroke="#5a3b20" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          {/* Open royal folio held in front */}
          <path d="M62 72 L74 68 L86 72 L86 90 L74 86 L62 90 Z" fill="#f7e7c2" stroke="#5c3a21" strokeWidth="1.6" />
          <line x1="74" y1="68" x2="74" y2="86" stroke="#5c3a21" strokeWidth="1.5" />
        </svg>
      );

    // =========================================================================
    // CAPÍTULO 4 — REVOLTAS NATIVISTAS E EMANCIPACIONISTAS (1684–1798)
    // =========================================================================
    case 'beckman':
      // Mercador Matias — Colono Maranhense (1684)
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2c2118" />
          {/* Warehouse timber & crates backdrop */}
          <rect x="66" y="14" width="22" height="22" rx="2" fill="#7c5228" opacity="0.45" />
          <line x1="66" y1="14" x2="88" y2="36" stroke="#452910" strokeWidth="1.6" opacity="0.55" />
          {/* Warm chestnut colonial coat & linen collar */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#7d4a26" />
          <path d="M37 61 L48 76 L59 61 Z" fill="#f3d9a4" />
          {/* Head & short colonial beard */}
          <circle cx="48" cy="43" r="16.5" fill="#e2b588" />
          <path d="M33 47 C35 57 41 61 48 61 C55 61 61 57 63 47 C57 52 39 52 33 47 Z" fill="#4f3018" />
          <circle cx="42" cy="41" r="2" fill="#201309" />
          <circle cx="54" cy="41" r="2" fill="#201309" />
          {/* Flat colonial merchant cap */}
          <ellipse cx="48" cy="27" rx="23" ry="6" fill="#452612" />
          <path d="M31 27 C33 15 63 15 65 27 Z" fill="#5e361a" />
          {/* Petition manifesto scroll */}
          <rect x="64" y="68" width="19" height="22" rx="2.5" fill="#f4dfb3" stroke="#5c3a21" strokeWidth="1.6" />
          <line x1="68" y1="74" x2="79" y2="74" stroke="#5c3a21" strokeWidth="1.5" />
          <line x1="68" y1="80" x2="78" y2="80" stroke="#7c562c" strokeWidth="1.3" />
        </svg>
      );

    case 'emboabas':
      // Minerador Bento — Faiscador das Minas (1708)
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#262a2e" />
          {/* Riverbank & mining hills backdrop */}
          <path d="M0 54 L28 24 L56 46 L82 22 L96 42 L96 96 L0 96 Z" fill="#3a403a" opacity="0.7" />
          {/* Rugged mining leather tunic & golden sash */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#6d4c2c" />
          <path d="M38 61 L48 77 L58 61 Z" fill="#ead8b2" />
          <path d="M29 66 L67 90 L60 96 L24 72 Z" fill="#d9a441" opacity="0.88" />
          {/* Sun-weathered face & mustache */}
          <circle cx="48" cy="43" r="16.5" fill="#d9a778" />
          <path d="M38 50 Q48 46 58 50 Q48 55 38 50 Z" fill="#462b16" />
          <circle cx="42" cy="41" r="2" fill="#1e1208" />
          <circle cx="54" cy="41" r="2" fill="#1e1208" />
          {/* Wide-brimmed Minas felt hat */}
          <ellipse cx="48" cy="27" rx="28" ry="6.5" fill="#3f2814" />
          <path d="M31 27 L36 13 L60 13 L65 27 Z" fill="#56371c" />
          <rect x="34" y="23" width="28" height="3.2" fill="#eab338" />
        </svg>
      );

    case 'mascates':
      // Comerciante Artur — Mercador Recifense (1710)
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#1b2a38" />
          {/* Stone bridge arch & Recife harbor hint */}
          <path d="M0 64 Q48 44 96 64 L96 96 L0 96 Z" fill="#2c4f6b" opacity="0.45" />
          {/* Recife merchant blue coat & gold buttons */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#25425e" />
          <path d="M39 61 L48 78 L57 61 Z" fill="#f7ebd2" />
          <circle cx="36" cy="75" r="2.2" fill="#eab338" />
          <circle cx="60" cy="75" r="2.2" fill="#eab338" />
          <circle cx="36" cy="84" r="2.2" fill="#eab338" />
          <circle cx="60" cy="84" r="2.2" fill="#eab338" />
          {/* Merchant face */}
          <circle cx="48" cy="43" r="16.5" fill="#e6be94" />
          <circle cx="42" cy="41" r="2" fill="#1b140d" />
          <circle cx="54" cy="41" r="2" fill="#1b140d" />
          <path d="M42 50 Q48 53 54 50" stroke="#593a1f" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* 1710 Recife merchant tricorn */}
          <path d="M21 30 Q48 14 75 30 L64 15 Q48 9 32 15 Z" fill="#192b3d" stroke="#eab338" strokeWidth="1.4" />
        </svg>
      );

    case 'vila_rica':
      // Tropeiro Filipe — Condutor de Cargas em Vila Rica (1720)
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#2a1d17" />
          {/* Warm furnace / Morro da Queimada glow */}
          <circle cx="78" cy="28" r="24" fill="#d96420" opacity="0.3" />
          {/* Tropeiro poncho & leather strap */}
          <path d="M15 96 C18 67 32 61 48 61 C64 61 78 67 81 96 Z" fill="#5e3d24" />
          <path d="M28 65 Q48 78 68 65 L72 78 Q48 90 24 78 Z" fill="#9c4824" opacity="0.88" />
          <path d="M39 61 L48 73 L57 61 Z" fill="#f3dfb5" />
          {/* Determined bearded face */}
          <circle cx="48" cy="43" r="16.5" fill="#d6a476" />
          <path d="M33 46 C34 57 41 61 48 61 C55 61 62 57 63 46 C57 52 39 52 33 46 Z" fill="#3e2412" />
          <circle cx="42" cy="41" r="2" fill="#1e1208" />
          <circle cx="54" cy="41" r="2" fill="#1e1208" />
          {/* Wide tropeiro leather hat */}
          <ellipse cx="48" cy="27" rx="28" ry="6.5" fill="#362010" />
          <path d="M31 27 L36 14 L60 14 L65 27 Z" fill="#4f3018" />
          <rect x="35" y="23" width="26" height="3" fill="#e8a83a" />
        </svg>
      );

    case 'inconfidencia':
      // Bacharel Cláudio — Poeta e Jurista em Vila Rica (1789)
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#241a24" />
          {/* Candlelight glow & Libertas red triangle emblem */}
          <circle cx="76" cy="26" r="18" fill="#f3b642" opacity="0.22" />
          <polygon points="75,16 84,32 66,32" fill="#b42d24" opacity="0.58" />
          {/* Plum jurist coat & ruffled white cravat */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#3a2736" />
          <path d="M40 61 L48 80 L56 61 Z" fill="#faf0d7" />
          <path d="M43 69 Q48 73 53 69" stroke="#cbb894" strokeWidth="1.4" fill="none" />
          {/* Head & powdered 1789 jurist wig */}
          <circle cx="48" cy="43" r="16.5" fill="#e7be96" />
          <path d="M30 37 C29 20 67 20 66 37 C59 29 37 29 30 37 Z" fill="#e8dfd0" />
          <circle cx="42" cy="42" r="2" fill="#20130a" />
          <circle cx="54" cy="42" r="2" fill="#20130a" />
          <path d="M43 51 Q48 53 53 51" stroke="#5a3b20" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          {/* Dark 18th-century tricorn */}
          <path d="M21 29 Q48 14 75 29 L63 15 Q48 10 33 15 Z" fill="#231721" stroke="#eab338" strokeWidth="1.2" />
        </svg>
      );

    case 'conjuracao_baiana':
      // Mestre Lucas — Alfaiate Liberto em Salvador (1798)
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect width="96" height="96" rx="10" fill="#172d24" />
          {/* Pasted Salvador broadsheet ("pasquim") backdrop */}
          <rect x="66" y="14" width="20" height="26" rx="2" fill="#f7e7c2" opacity="0.34" />
          <line x1="70" y1="21" x2="82" y2="21" stroke="#f7e7c2" strokeWidth="1.5" opacity="0.55" />
          <line x1="70" y1="27" x2="80" y2="27" stroke="#f7e7c2" strokeWidth="1.3" opacity="0.55" />
          {/* Emerald tailor's waistcoat & cream linen shirt */}
          <path d="M16 96 C19 67 32 61 48 61 C64 61 77 67 80 96 Z" fill="#1f4d3b" />
          <path d="M39 61 L48 77 L57 61 Z" fill="#f8eed7" />
          {/* Golden tailor's measuring tape draped over shoulders */}
          <path d="M32 63 L36 90 M64 63 L60 90" stroke="#f3cf6b" strokeWidth="3.2" strokeLinecap="round" />
          {/* Dignified Afro-Bahian artisan face */}
          <circle cx="48" cy="44" r="16.5" fill="#754626" />
          <circle cx="42" cy="42" r="2" fill="#1b1008" />
          <circle cx="54" cy="42" r="2" fill="#1b1008" />
          <path d="M43 51 Q48 54 53 51" stroke="#361d0e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Dark curly hair & green-gold artisan cap */}
          <path d="M29 38 C29 19 67 19 67 38 C59 30 37 30 29 38 Z" fill="#24150e" />
          <path d="M31 28 Q48 16 65 28 L62 32 Q48 23 34 32 Z" fill="#163529" stroke="#f3cf6b" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const AchievementIconSvg: React.FC<{ id: AchievementId; earned: boolean; className?: string }> = ({
  id,
  earned,
  className = 'w-6 h-6',
}) => {
  const stroke = earned ? '#241608' : '#7b6244';
  const accent = earned ? '#eab338' : '#b8a07d';

  switch (id) {
    case 'explorador':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="11" fill={accent} fillOpacity={earned ? 0.35 : 0.12} stroke={stroke} strokeWidth="1.8" />
          <polygon points="14,5 17,14 14,23 11,14" fill={stroke} />
          <circle cx="14" cy="14" r="2" fill="#fbf0d6" />
        </svg>
      );
    case 'olhar_critico':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7" fill={accent} fillOpacity={earned ? 0.35 : 0.12} stroke={stroke} strokeWidth="2" />
          <line x1="17.5" y1="17.5" x2="24" y2="24" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'historiador':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M7 5 H20 A3 3 0 0 1 23 8 V20 A3 3 0 0 1 20 23 H8 A3 3 0 0 1 5 20 V8 A3 3 0 0 1 7 5 Z"
            fill={accent}
            fillOpacity={earned ? 0.35 : 0.12}
            stroke={stroke}
            strokeWidth="1.8"
          />
          <line x1="9" y1="10" x2="19" y2="10" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="9" y1="14" x2="19" y2="14" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="9" y1="18" x2="15" y2="18" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mestre_colonial':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M4 20 L6 9 L11 14 L14 6 L17 14 L22 9 L24 20 Z"
            fill={accent}
            fillOpacity={earned ? 0.5 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="5" y1="23" x2="23" y2="23" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // Capítulo 2 — Medalhas de Expansão, Invasões e Interiorização
    case 'desbravador_fronteiras':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M4 19 L10 9 L15 15 L20 8 L24 19 Z"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M4 23 Q14 19 24 23" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'cronista_recife_sertao':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M6 22 V12 H9 V9 H12 V6 H16 V9 H19 V12 H22 V22 Z"
            fill={accent}
            fillOpacity={earned ? 0.42 : 0.14}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="12" y="15" width="4" height="7" fill={stroke} />
        </svg>
      );
    case 'arquivista_missoes':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M7 22 V11 L14 6 L21 11 V22 Z"
            fill={accent}
            fillOpacity={earned ? 0.4 : 0.14}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="14" y1="3" x2="14" y2="8" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="11.5" y1="5.5" x2="16.5" y2="5.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="12" y="15" width="4" height="7" rx="1.5" fill={stroke} />
        </svg>
      );
    case 'mestre_uti_possidetis':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <polygon
            points="10,23 11.5,8 14,4 16.5,8 18,23"
            fill={accent}
            fillOpacity={earned ? 0.48 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="6" y1="23" x2="22" y2="23" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <circle cx="14" cy="13" r="2" fill={stroke} />
        </svg>
      );

    // Capítulo 3 — Medalhas das Minas Gerais
    case 'desbravador_minas':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M5 17 C5 21 9 23 14 23 C19 23 23 21 23 17 L19 14 H9 Z"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon points="11,11 14,5 17,11" fill={accent} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="14" cy="18" r="2" fill={stroke} />
        </svg>
      );
    case 'olhar_critico_gerais':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <polygon
            points="5,20 9,10 19,10 23,20"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="15" r="3" fill="none" stroke={stroke} strokeWidth="1.6" />
          <line x1="14" y1="5" x2="14" y2="8" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'arquivista_xviii':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M6 6 H19 A3 3 0 0 1 22 9 V20 A3 3 0 0 1 19 23 H9 A3 3 0 0 1 6 20 Z"
            fill={accent}
            fillOpacity={earned ? 0.35 : 0.12}
            stroke={stroke}
            strokeWidth="1.8"
          />
          <line x1="9" y1="11" x2="17" y2="11" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="9" y1="15" x2="15" y2="15" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="19" cy="19" r="4" fill={accent} stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case 'mestre_ouro_revoltas':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <polygon
            points="14,4 24,22 4,22"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.15}
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="16" r="2.6" fill={stroke} />
        </svg>
      );

    // Capítulo 3 — Medalhas do Rio Joanino e Independência (1808–1822)
    case 'cronista_corte':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M5 20 L8 10 L14 14 L20 10 L23 20 Z"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="7" r="2.2" fill={accent} stroke={stroke} strokeWidth="1.4" />
          <line x1="6" y1="23" x2="22" y2="23" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'olhar_constitucional':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect
            x="6"
            y="5"
            width="16"
            height="18"
            rx="2.5"
            fill={accent}
            fillOpacity={earned ? 0.35 : 0.12}
            stroke={stroke}
            strokeWidth="1.8"
          />
          <line x1="10" y1="10" x2="18" y2="10" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="10" y1="14" x2="18" y2="14" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="14" cy="19" r="2" fill={stroke} />
        </svg>
      );
    case 'arquivista_1822':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M6 19 C9 13 15 8 22 6 C21 13 17 18 11 21 Z"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.15}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="5" y1="23" x2="14" y2="14" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'artifice_independencia':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <polygon
            points="14,3 25,14 14,25 3,14"
            fill={accent}
            fillOpacity={earned ? 0.48 : 0.15}
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="4" fill={earned ? '#1f5138' : '#7b6244'} />
        </svg>
      );

    // Capítulo 4 — Medalhas das Revoltas Nativistas e Emancipacionistas (1684–1798)
    case 'cronista_revoltas':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M6 21 V7 L22 10 L18 14 L22 18 L6 16"
            fill={accent}
            fillOpacity={earned ? 0.45 : 0.14}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <line x1="6" y1="5" x2="6" y2="23" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'voz_nativista':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M5 17 L13 13 L21 7 V21 L13 17 L5 17 Z"
            fill={accent}
            fillOpacity={earned ? 0.42 : 0.14}
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="9" y1="17" x2="11" y2="23" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'arquivista_liberdade':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect
            x="5"
            y="5"
            width="18"
            height="18"
            rx="2.5"
            fill={accent}
            fillOpacity={earned ? 0.35 : 0.12}
            stroke={stroke}
            strokeWidth="1.8"
          />
          <polygon points="14,9 19,18 9,18" fill={earned ? '#b42d24' : '#7b6244'} />
        </svg>
      );
    case 'guardiao_emancipacao':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M14 4 L23 19 H5 Z"
            fill={accent}
            fillOpacity={earned ? 0.48 : 0.15}
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14.5" r="2.6" fill={stroke} />
          <line x1="6" y1="23" x2="22" y2="23" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const QuizMedalIconSvg: React.FC<{
  id: QuizMedalId;
  earned: boolean;
  className?: string;
}> = ({ id, earned, className = 'w-6 h-6' }) => {
  const stroke = earned ? '#241608' : '#7b6244';
  const accent = earned ? '#eab338' : '#b8a07d';

  if (id === 'vencedor_conto_reis') {
    // Imperial gold coin & laurel crown representing 1 Conto de Réis
    return (
      <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
        <circle
          cx="14"
          cy="14"
          r="10.5"
          fill={accent}
          fillOpacity={earned ? 0.52 : 0.16}
          stroke={stroke}
          strokeWidth="1.8"
        />
        <circle
          cx="14"
          cy="14"
          r="7.2"
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
          strokeDasharray="2 1.8"
        />
        <path
          d="M9.5 16.5 L10.5 11.5 L14 13.8 L17.5 11.5 L18.5 16.5 Z"
          fill={earned ? '#241608' : '#7b6244'}
        />
      </svg>
    );
  }

  // estudioso_acervo — Open historical archive codex with check emblem
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <path
        d="M4.5 7.5 C8 6 11.5 6.8 14 8.5 C16.5 6.8 20 6 23.5 7.5 V20.5 C20 19 16.5 19.8 14 21.5 C11.5 19.8 8 19 4.5 20.5 Z"
        fill={accent}
        fillOpacity={earned ? 0.44 : 0.14}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="14" y1="8.5" x2="14" y2="21.5" stroke={stroke} strokeWidth="1.6" />
      <line x1="7.5" y1="12" x2="11.5" y2="12.8" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="16.5" y1="12.8" x2="20.5" y2="12" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7.5" y1="15.8" x2="11.5" y2="16.4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="16.5" y1="16.4" x2="20.5" y2="15.8" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};
