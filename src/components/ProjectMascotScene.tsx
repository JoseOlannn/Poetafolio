"use client";

import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

const INK = "#11131A";

const HALO_BG: Record<Project["accent"], string> = {
  terra: "#FFE44D",
  sage: "#FFE44D",
  mustard: "#FFFFFF",
  ocean: "#FFE44D",
};

function HalftoneHalo({
  patternId,
  fill,
  cx = 170,
  cy = 114,
  r = 68,
}: {
  patternId: string;
  fill: string;
  cx?: number;
  cy?: number;
  r?: number;
}) {
  return (
    <g>
      <defs>
        <pattern id={patternId} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill={INK} fillOpacity="0.14" />
        </pattern>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="3.2" />
      <circle cx={cx} cy={cy} r={r - 2} fill={`url(#${patternId})`} />
    </g>
  );
}

function ComicSparkle({
  x,
  y,
  size = 12,
  fill = "#FFE44D",
  delay = 0,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  delay?: number;
}) {
  return (
    <path
      d={`M${x} ${y - size} L${x + size * 0.28} ${y - size * 0.28} L${x + size} ${y} L${x + size * 0.28} ${y + size * 0.28} L${x} ${y + size} L${x - size * 0.28} ${y + size * 0.28} L${x - size} ${y} L${x - size * 0.28} ${y - size * 0.28} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth="2.2"
      strokeLinejoin="round"
      className="svg-sparkle"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

function SceneFrame({
  speech,
  chip,
  children,
}: {
  speech: string;
  chip: string;
  children: ReactNode;
}) {
  return (
    <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center lg:max-w-[465px]">
      {/* Floating Comic speech bubble */}
      <div className="svg-float-bubble relative mb-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink shadow-[3px_3px_0_#11131A] sm:text-[11px]">
        {speech}
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      {/* Centered bold-ink vector illustration */}
      <div className="w-full transition-transform duration-300 group-hover:scale-[1.03]">
        {children}
      </div>

      {/* Compact neo-brutalist technical badge */}
      <span className="mt-1 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink shadow-[3px_3px_0_#11131A] sm:text-[10.5px]">
        {chip}
      </span>
    </div>
  );
}

export default function ProjectMascotScene({
  id,
  accent,
}: {
  id: string;
  accent: Project["accent"];
}) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const halo = HALO_BG[accent];

  // 1. Acuerdo Social: Perrito Cacaíto + vecina saludando + pin cívico
  if (id === "raices") {
    return (
      <SceneFrame speech={isEn ? "NEIGHBORHOOD MAP!" : "¡MAPA DEL BARRIO!"} chip="GEO + FEED · TABASCO">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-raices" fill={halo} />
          <ComicSparkle x={88} y={62} size={11} fill="#FFFFFF" />
          <ComicSparkle x={256} y={70} size={10} fill="#4F1BF7" delay={0.6} />

          <path d="M88 182 Q170 156 252 182 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

          {/* Smiling civic neighbor */}
          <g className="svg-bob-sm">
            <path d="M110 176 C110 144, 152 144, 152 176 Z" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M108 118 C104 142, 110 152, 118 154 L144 154 C152 152, 158 142, 154 118 Z" fill="#1E1B2E" stroke={INK} strokeWidth="3" />
            <circle cx="131" cy="126" r="19" fill="#F2B88D" stroke={INK} strokeWidth="3.2" />
            <path d="M112 122 C116 105, 146 105, 150 122 C142 114, 120 114, 112 122 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.8" />
            <g className="svg-blink">
              <circle cx="124" cy="126" r="2.4" fill={INK} />
              <circle cx="138" cy="126" r="2.4" fill={INK} />
            </g>
            <path d="M126 134 Q131 139 136 134" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Floating Map Pin */}
          <g className="svg-bob" style={{ animationDelay: "0.4s" }}>
            <path
              d="M236 62 C222 62, 212 73, 212 86 C212 103, 236 124, 236 124 C236 124, 260 103, 260 86 C260 73, 250 62, 236 62 Z"
              fill="#4F1BF7"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <circle cx="236" cy="85" r="8.5" fill="#FFE44D" stroke={INK} strokeWidth="2.8" />
          </g>

          {/* Cute Perrito Cacaíto Mascot */}
          <g className="svg-bob" style={{ animationDelay: "0.2s" }}>
            <g className="svg-tail-r">
              <path d="M210 164 C226 156, 234 144, 228 136" stroke="#D97706" strokeWidth="10" strokeLinecap="round" />
              <path d="M210 164 C226 156, 234 144, 228 136" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </g>
            <g className="svg-wave-l">
              <path d="M174 150 C162 146, 156 138, 156 132 C156 127, 164 126, 167 134 C170 140, 174 144, 178 148 Z" fill="#FDE68A" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <ellipse cx="192" cy="158" rx="24" ry="22" fill="#F59E0B" stroke={INK} strokeWidth="3.2" />
            <path d="M174 142 Q192 152 210 142 L192 162 Z" fill="#00D67D" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            <ellipse cx="182" cy="179" rx="8" ry="6" fill="#FDE68A" stroke={INK} strokeWidth="3" />
            <ellipse cx="204" cy="179" rx="8" ry="6" fill="#FDE68A" stroke={INK} strokeWidth="3" />
            <ellipse cx="166" cy="118" rx="9" ry="15" fill="#92400E" stroke={INK} strokeWidth="3.2" transform="rotate(14 166 118)" />
            <ellipse cx="218" cy="118" rx="9" ry="15" fill="#92400E" stroke={INK} strokeWidth="3.2" transform="rotate(-14 218 118)" />
            <circle cx="192" cy="118" r="24" fill="#FBBF24" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="192" cy="126" rx="13" ry="9.5" fill="#FEF3C7" stroke={INK} strokeWidth="2.6" />
            <ellipse cx="192" cy="122" rx="4.5" ry="3.2" fill={INK} />
            <path d="M187 129 Q192 134 197 129" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <g className="svg-blink" style={{ animationDelay: "0.9s" }}>
              <circle cx="182" cy="113" r="3.6" fill={INK} />
              <circle cx="183" cy="111.8" r="1.2" fill="#FFFFFF" />
              <circle cx="202" cy="113" r="3.6" fill={INK} />
              <circle cx="203" cy="111.8" r="1.2" fill="#FFFFFF" />
            </g>
            <ellipse cx="175" cy="122" rx="3.5" ry="2" fill="#FB7185" fillOpacity="0.65" />
            <ellipse cx="209" cy="122" rx="3.5" ry="2" fill="#FB7185" fillOpacity="0.65" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 2. TRAXI Pre-Route: Zorrito copiloto con audífonos + mini autobús Aula Móvil
  if (id === "routix") {
    return (
      <SceneFrame speech={isEn ? "SMART ROUTE!" : "¡RUTA SIN TRÁFICO!"} chip="GPS LIVE · GEMINI AI">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-routix" fill={halo} />
          <ComicSparkle x={88} y={64} size={11} fill="#00D67D" />
          <ComicSparkle x={256} y={76} size={10} fill="#FFFFFF" delay={0.5} />

          <path d="M84 182 H260" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d="M100 188 H246" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="8 8" strokeLinecap="round" />

          {/* Mini Bus */}
          <g className="svg-bob-sm">
            <rect x="172" y="106" width="84" height="56" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <rect x="180" y="114" width="22" height="18" rx="4" fill="#00D67D" stroke={INK} strokeWidth="2.4" />
            <rect x="208" y="114" width="22" height="18" rx="4" fill="#FFE44D" stroke={INK} strokeWidth="2.4" />
            <rect x="236" y="114" width="14" height="18" rx="4" fill="#C7D2FE" stroke={INK} strokeWidth="2.4" />
            <rect x="172" y="140" width="84" height="9" fill="#4F1BF7" stroke={INK} strokeWidth="2.6" />
            <circle cx="192" cy="166" r="10" fill={INK} />
            <circle cx="192" cy="166" r="4" fill="#FFFFFF" />
            <circle cx="236" cy="166" r="10" fill={INK} />
            <circle cx="236" cy="166" r="4" fill="#FFFFFF" />
            <g className="svg-steam">
              <path d="M210 92 Q216 86 222 92" stroke="#00D67D" strokeWidth="3" strokeLinecap="round" />
              <path d="M204 84 Q216 74 228 84" stroke="#00D67D" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>

          {/* Cute Orange Fox Co-pilot */}
          <g className="svg-bob" style={{ animationDelay: "0.25s" }}>
            <path
              d="M114 162 C90 156, 86 138, 98 130 C106 134, 110 144, 118 156 Z"
              fill="#F97316"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
              className="svg-tail-l"
            />
            <g className="svg-wave-r">
              <path d="M150 148 C160 144, 166 136, 166 130 C166 126, 159 125, 157 132 C154 138, 152 142, 148 145 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <ellipse cx="136" cy="156" rx="22" ry="22" fill="#F97316" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="136" cy="160" rx="12" ry="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <ellipse cx="124" cy="177" rx="8" ry="6" fill={INK} />
            <ellipse cx="148" cy="177" rx="8" ry="6" fill={INK} />
            <polygon points="114,104 110,80 128,94" fill="#F97316" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="158,104 162,80 144,94" fill="#F97316" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <ellipse cx="136" cy="116" rx="26" ry="22" fill="#F97316" stroke={INK} strokeWidth="3.2" />
            <path d="M111 118 Q136 112 161 118 C158 134, 144 138, 136 138 C128 138, 114 134, 111 118 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <path d="M108 112 C108 86, 164 86, 164 112" stroke="#4F1BF7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <rect x="102" y="106" width="10" height="16" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <rect x="160" y="106" width="10" height="16" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <g className="svg-blink">
              <circle cx="126" cy="114" r="3.4" fill={INK} />
              <circle cx="127" cy="112.8" r="1.2" fill="#FFFFFF" />
              <circle cx="146" cy="114" r="3.4" fill={INK} />
              <circle cx="147" cy="112.8" r="1.2" fill="#FFFFFF" />
            </g>
            <polygon points="133,121 139,121 136,125" fill={INK} />
            <path d="M131 128 Q136 132 141 128" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 3. IT Engine Lab: Gatito-bot arquitecto con lentes + escudo verde ✓
  if (id === "it-engine") {
    return (
      <SceneFrame speech={isEn ? "7 GATES PASS!" : "¡7 GATES EN PASS!"} chip="33 ROLES · 17 AGENTS">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-it" fill={halo} />
          <ComicSparkle x={88} y={66} size={12} fill="#00D67D" />
          <ComicSparkle x={254} y={68} size={11} fill="#4F1BF7" delay={0.4} />

          {/* Floating Shield */}
          <g className="svg-bob" style={{ animationDelay: "0.3s" }}>
            <path
              d="M236 92 L262 100 V122 C262 136, 236 148, 236 148 C236 148, 210 136, 210 122 V100 Z"
              fill="#00D67D"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M226 120 L233 127 L247 112" stroke={INK} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Cat-Bot */}
          <g className="svg-bob">
            <g className="svg-tail-l">
              <path d="M136 166 C112 162, 108 144, 118 136" stroke="#4F1BF7" strokeWidth="8" strokeLinecap="round" />
              <path d="M136 166 C112 162, 108 144, 118 136" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            </g>
            <g className="svg-wave-r">
              <path d="M188 150 C198 146, 205 138, 205 132 C205 127, 198 126, 195 133 C192 140, 190 144, 184 147 Z" fill="#3B4260" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <rect x="136" y="138" width="56" height="44" rx="20" fill="#272B3F" stroke={INK} strokeWidth="3.2" />
            <rect x="150" y="148" width="28" height="20" rx="8" fill="#4F1BF7" stroke={INK} strokeWidth="2.6" />
            <circle cx="164" cy="158" r="4" fill="#00D67D" />
            <ellipse cx="148" cy="184" rx="10" ry="6" fill="#00D67D" stroke={INK} strokeWidth="3" />
            <ellipse cx="180" cy="184" rx="10" ry="6" fill="#00D67D" stroke={INK} strokeWidth="3" />

            <line x1="164" y1="86" x2="164" y2="72" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="164" cy="70" r="5" fill="#00D67D" stroke={INK} strokeWidth="2.6" />
            <polygon points="136,98 130,74 152,88" fill="#272B3F" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="192,98 198,74 176,88" fill="#272B3F" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <ellipse cx="164" cy="112" rx="30" ry="25" fill="#272B3F" stroke={INK} strokeWidth="3.2" />
            <rect x="140" y="98" width="48" height="26" rx="12" fill={INK} stroke="#4F1BF7" strokeWidth="2.4" />
            <g className="svg-blink">
              <circle cx="153" cy="111" r="4.5" fill="#00D67D" />
              <circle cx="175" cy="111" r="4.5" fill="#00D67D" />
            </g>
            <circle cx="153" cy="111" r="8" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="175" cy="111" r="8" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="161" y1="111" x2="167" y2="111" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M160 119 Q164 122 168 119" stroke="#00D67D" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 4. CommunityLab: Búho con lentes + dos amigos en colina
  if (id === "communitylab") {
    return (
      <SceneFrame speech={isEn ? "ACTIVE COMMUNITY!" : "¡COMUNIDAD ACTIVA!"} chip="FOROS · REALTIME">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-comm" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" />
          <ComicSparkle x={256} y={70} size={11} fill="#4F1BF7" delay={0.5} />

          <path d="M90 182 Q170 144 250 182 Z" fill="#00D67D" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

          <g className="svg-bob-sm">
            <path d="M108 174 C108 148, 142 148, 142 174 Z" fill="#4F1BF7" stroke={INK} strokeWidth="3" />
            <circle cx="125" cy="130" r="16" fill="#F5C097" stroke={INK} strokeWidth="3" />
            <path d="M109 126 C111 112, 139 112, 141 126 C133 120, 117 120, 109 126 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <g className="svg-blink">
              <circle cx="120" cy="130" r="2.2" fill={INK} />
              <circle cx="130" cy="130" r="2.2" fill={INK} />
            </g>
            <path d="M121 136 Q125 140 129 136" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          <g className="svg-bob-sm" style={{ animationDelay: "0.4s" }}>
            <path d="M148 174 C148 148, 182 148, 182 174 Z" fill="#FFE44D" stroke={INK} strokeWidth="3" />
            <circle cx="165" cy="130" r="16" fill="#E3A579" stroke={INK} strokeWidth="3" />
            <circle cx="155" cy="116" r="7" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <circle cx="166" cy="113" r="8" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <circle cx="176" cy="117" r="7" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <g className="svg-blink" style={{ animationDelay: "0.8s" }}>
              <circle cx="160" cy="130" r="2.2" fill={INK} />
              <circle cx="170" cy="130" r="2.2" fill={INK} />
            </g>
            <path d="M161 136 Q165 140 169 136" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          <g className="svg-bob" style={{ animationDelay: "0.2s" }}>
            <ellipse cx="218" cy="144" rx="26" ry="30" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="218" cy="152" rx="16" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="196,118 190,104 206,112" fill="#4F1BF7" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="240,118 246,104 230,112" fill="#4F1BF7" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="208" cy="128" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <circle cx="228" cy="128" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <line x1="218" y1="128" x2="218" y2="128" stroke={INK} strokeWidth="2.8" />
            <g className="svg-blink" style={{ animationDelay: "1.2s" }}>
              <circle cx="208" cy="128" r="3.4" fill={INK} />
              <circle cx="228" cy="128" r="3.4" fill={INK} />
            </g>
            <polygon points="214,133 222,133 218,139" fill="#F59E0B" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse
              cx="192"
              cy="148"
              rx="7"
              ry="14"
              fill="#3B12B8"
              stroke={INK}
              strokeWidth="2.8"
              className="svg-wave-l"
            />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 5. Fucho (wc-prediction): Cachorrito de tigre con jersey índigo y balón
  if (id === "wc-prediction") {
    return (
      <SceneFrame speech={isEn ? "68% WIN PROB!" : "¡68% PROBABILIDAD!"} chip="XGBOOST · ELO · SHAP">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-wc" fill={halo} />
          <ComicSparkle x={88} y={64} size={11} fill="#FFFFFF" />
          <ComicSparkle x={256} y={70} size={12} fill="#4F1BF7" delay={0.4} />

          <path d="M98 182 Q170 164 244 182 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

          {/* Calm Bouncing Soccer Ball */}
          <g className="svg-ball">
            <circle cx="234" cy="158" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <polygon points="234,148 242,154 239,164 229,164 226,154" fill={INK} />
            <path d="M234 138 V148 M252 152 L242 154 M246 174 L239 164 M222 174 L229 164 M216 152 L226 154" stroke={INK} strokeWidth="2.4" />
          </g>

          {/* Cute Striped Tiger Cub Mascot */}
          <g className="svg-bob">
            <g className="svg-tail-l">
              <path d="M130 164 C106 156, 102 140, 114 132" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
              <path d="M130 164 C106 156, 102 140, 114 132" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            </g>
            <g className="svg-wave-r">
              <path d="M174 148 C184 142, 190 134, 189 128 C189 123, 182 123, 180 130 C177 136, 174 140, 170 144 Z" fill="#FB923C" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <ellipse cx="128" cy="144" rx="8" ry="12" fill="#FB923C" stroke={INK} strokeWidth="3" transform="rotate(24 128 144)" />
            <ellipse cx="154" cy="156" rx="25" ry="24" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" />
            <path d="M144 134 L154 143 L164 134" stroke="#FFE44D" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="140" cy="179" rx="9" ry="6" fill="#FED7AA" stroke={INK} strokeWidth="3" />
            <ellipse cx="168" cy="179" rx="9" ry="6" fill="#FED7AA" stroke={INK} strokeWidth="3" />
            <circle cx="132" cy="94" r="9" fill="#FB923C" stroke={INK} strokeWidth="3" />
            <circle cx="176" cy="94" r="9" fill="#FB923C" stroke={INK} strokeWidth="3" />
            <circle cx="154" cy="114" r="26" fill="#FB923C" stroke={INK} strokeWidth="3.2" />
            <path d="M154 88 V97 M145 91 L148 97 M163 91 L160 97" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M129 114 H136 M172 114 H179" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="154" cy="123" rx="14" ry="9" fill="#FFF7ED" stroke={INK} strokeWidth="2.6" />
            <polygon points="150,119 158,119 154,123" fill={INK} />
            <path d="M148 126 Q154 132 160 126" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <g className="svg-blink">
              <circle cx="143" cy="110" r="3.6" fill={INK} />
              <circle cx="144" cy="108.8" r="1.2" fill="#FFFFFF" />
              <circle cx="165" cy="110" r="3.6" fill={INK} />
              <circle cx="166" cy="108.8" r="1.2" fill="#FFFFFF" />
            </g>
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 6. DataSPilot: Shiba Inu piloto con goggles señalando barras KPI
  if (id === "dataspilot") {
    return (
      <SceneFrame speech={isEn ? "+34% AI ROI!" : "¡+34% ROI CON IA!"} chip="ERP · BI · AI COPILOT">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-dp" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" />
          <ComicSparkle x={256} y={68} size={11} fill="#FFFFFF" delay={0.4} />

          <g>
            <rect x="192" y="96" width="66" height="82" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <rect x="202" y="144" width="12" height="24" rx="4" fill="#CBD5E1" stroke={INK} strokeWidth="2.4" />
            <rect x="219" y="128" width="12" height="40" rx="4" fill="#4F1BF7" stroke={INK} strokeWidth="2.4" />
            <rect x="236" y="112" width="12" height="56" rx="4" fill="#00D67D" stroke={INK} strokeWidth="2.4" />
            <path d="M202 124 L224 114 L244 102" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          </g>

          <g className="svg-bob">
            <g className="svg-wave-r">
              <path d="M162 146 L184 140 C189 139, 191 146, 185 149 L164 156 Z" fill="#FFFBEB" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <ellipse cx="144" cy="156" rx="24" ry="24" fill="#F59E0B" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="144" cy="161" rx="14" ry="15" fill="#FFFBEB" stroke={INK} strokeWidth="2.4" />
            <path d="M124 138 Q144 146 164 138 L158 148 Q144 153 128 148 Z" fill="#00D67D" stroke={INK} strokeWidth="2.6" />
            <ellipse cx="132" cy="179" rx="8" ry="6" fill="#FFFBEB" stroke={INK} strokeWidth="3" />
            <ellipse cx="156" cy="179" rx="8" ry="6" fill="#FFFBEB" stroke={INK} strokeWidth="3" />
            <polygon points="122,102 118,78 136,92" fill="#F59E0B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="166,102 170,78 152,92" fill="#F59E0B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <circle cx="144" cy="114" r="26" fill="#F59E0B" stroke={INK} strokeWidth="3.2" />
            <path d="M119 118 Q144 112 169 118 C166 135, 154 140, 144 140 C134 140, 122 135, 119 118 Z" fill="#FFFBEB" stroke={INK} strokeWidth="2.6" />
            <rect x="122" y="92" width="19" height="12" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <rect x="147" y="92" width="19" height="12" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <line x1="141" y1="98" x2="147" y2="98" stroke={INK} strokeWidth="2.8" />
            <g className="svg-blink">
              <circle cx="134" cy="115" r="3.4" fill={INK} />
              <circle cx="154" cy="115" r="3.4" fill={INK} />
            </g>
            <ellipse cx="144" cy="122" rx="4.5" ry="3.2" fill={INK} />
            <path d="M139 128 Q144 132 149 128" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 7. Plataforma ML (mini-ml): Gatito científico con lentes junto a curva ML brillante
  if (id === "mini-ml") {
    return (
      <SceneFrame speech={isEn ? "94.2% ACCURACY!" : "¡94.2% PRECISIÓN!"} chip="SCIKIT-LEARN · AUTOML">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-ml" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" />
          <ComicSparkle x={256} y={70} size={11} fill="#4F1BF7" delay={0.5} />

          <g>
            <rect x="190" y="96" width="68" height="76" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <path d="M200 156 C212 152, 218 128, 228 130 S242 114, 248 110" stroke="#4F1BF7" strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="248" cy="110" r="6" fill="#00D67D" stroke={INK} strokeWidth="2.6" className="svg-sparkle" />
          </g>

          <g className="svg-bob">
            <g className="svg-tail-l">
              <path d="M126 164 C102 158, 98 140, 108 132" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
              <path d="M126 164 C102 158, 98 140, 108 132" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            </g>
            <g className="svg-wave-r">
              <path d="M162 146 L182 138 C187 136, 190 143, 184 147 L166 154 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <ellipse cx="146" cy="156" rx="23" ry="23" fill="#64748B" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="146" cy="160" rx="13" ry="15" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="134" cy="178" rx="8" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <ellipse cx="158" cy="178" rx="8" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <polygon points="124,102 120,78 138,92" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="168,102 172,78 154,92" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <circle cx="146" cy="114" r="25" fill="#64748B" stroke={INK} strokeWidth="3.2" />
            <path d="M126 122 C132 114, 160 114, 166 122 C164 134, 154 139, 146 139 C138 139, 128 134, 126 122 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <circle cx="136" cy="114" r="8" fill="#FFFFFF" fillOpacity="0.25" stroke={INK} strokeWidth="2.6" />
            <circle cx="156" cy="114" r="8" fill="#FFFFFF" fillOpacity="0.25" stroke={INK} strokeWidth="2.6" />
            <line x1="144" y1="114" x2="148" y2="114" stroke={INK} strokeWidth="2.6" />
            <g className="svg-blink">
              <circle cx="136" cy="114" r="3.2" fill={INK} />
              <circle cx="156" cy="114" r="3.2" fill={INK} />
            </g>
            <polygon points="143,121 149,121 146,125" fill="#FB7185" />
            <path d="M141 128 Q146 132 151 128" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 8. Agenda+: Osito ágil con insignia check + tablero Kanban
  if (id === "agenda") {
    return (
      <SceneFrame speech={isEn ? "SPRINT ON TRACK!" : "¡SPRINT AL DÍA!"} chip="SCRUM · KANBAN">
        <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-ag" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" />
          <ComicSparkle x={256} y={70} size={11} fill="#4F1BF7" delay={0.5} />

          <g>
            <rect x="192" y="96" width="66" height="78" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <rect x="200" y="106" width="14" height="58" rx="4" fill="#EEF0FA" />
            <rect x="218" y="106" width="14" height="58" rx="4" fill="#EEF0FA" />
            <rect x="236" y="106" width="14" height="58" rx="4" fill="#EEF0FA" />
            <rect x="202" y="112" width="10" height="14" rx="3" fill="#4F1BF7" stroke={INK} strokeWidth="1.8" />
            <rect x="220" y="120" width="10" height="16" rx="3" fill="#FFE44D" stroke={INK} strokeWidth="1.8" className="svg-bob-sm" />
            <rect x="238" y="110" width="10" height="18" rx="3" fill="#00D67D" stroke={INK} strokeWidth="1.8" />
          </g>

          <g className="svg-bob">
            <g className="svg-wave-r">
              <path d="M162 146 L178 136" stroke="#B46A39" strokeWidth="9" strokeLinecap="round" />
              <circle cx="182" cy="134" r="12" fill="#00D67D" stroke={INK} strokeWidth="2.8" />
              <path d="M177 134 L181 138 L188 130" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <ellipse cx="144" cy="156" rx="25" ry="24" fill="#B46A39" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="144" cy="160" rx="14" ry="15" fill="#FDE6C4" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="130" cy="179" rx="9" ry="6" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <ellipse cx="158" cy="179" rx="9" ry="6" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <circle cx="124" cy="94" r="9.5" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <circle cx="124" cy="94" r="4.5" fill="#FDE6C4" />
            <circle cx="164" cy="94" r="9.5" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <circle cx="164" cy="94" r="4.5" fill="#FDE6C4" />
            <circle cx="144" cy="114" r="25" fill="#B46A39" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="144" cy="121" rx="13" ry="9" fill="#FDE6C4" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="144" cy="117" rx="4.5" ry="3.2" fill={INK} />
            <path d="M139 124 Q144 128 149 124" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <g className="svg-blink">
              <circle cx="134" cy="110" r="3.4" fill={INK} />
              <circle cx="154" cy="110" r="3.4" fill={INK} />
            </g>
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 9. Wattio: Ardillita electricista con casco amarillo sosteniendo foco encendido
  return (
    <SceneFrame speech={isEn ? "100% OFFLINE!" : "¡100% OFFLINE!"} chip="SQLITE · COTIZADOR">
      <svg viewBox="56 38 228 160" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
        <HalftoneHalo patternId="ht-wt" fill={halo} />
        <ComicSparkle x={88} y={66} size={11} fill="#00D67D" />
        <ComicSparkle x={256} y={70} size={12} fill="#FFFFFF" delay={0.5} />

        {/* Glowing Lightbulb */}
        <g className="svg-bob" style={{ animationDelay: "0.3s" }}>
          <circle cx="228" cy="126" r="18" fill="#FFE44D" stroke={INK} strokeWidth="3.2" />
          <rect x="220" y="142" width="16" height="10" rx="3" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
          <polygon points="229,115 222,126 228,126 226,135 235,123 229,123" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </g>

        <g className="svg-bob">
          <g className="svg-tail-l">
            <path d="M130 170 C90 164, 82 114, 108 98 C122 92, 130 106, 120 118" stroke="#EA580C" strokeWidth="22" strokeLinecap="round" />
            <path d="M130 170 C90 164, 82 114, 108 98" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          </g>
          <g className="svg-wave-r">
            <path d="M168 144 L190 136 C195 135, 197 142, 191 145 L170 152 Z" fill="#FFEDD5" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          </g>
          <ellipse cx="154" cy="156" rx="22" ry="23" fill="#F97316" stroke={INK} strokeWidth="3.2" />
          <ellipse cx="156" cy="160" rx="12" ry="14" fill="#FFEDD5" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="144" cy="178" rx="8" ry="6" fill="#FFEDD5" stroke={INK} strokeWidth="3" />
          <ellipse cx="168" cy="178" rx="8" ry="6" fill="#FFEDD5" stroke={INK} strokeWidth="3" />
          <polygon points="136,102 132,80 148,94" fill="#F97316" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="172,102 176,80 160,94" fill="#F97316" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="154" cy="116" r="24" fill="#F97316" stroke={INK} strokeWidth="3.2" />
          <ellipse cx="162" cy="122" rx="11" ry="8" fill="#FFEDD5" stroke={INK} strokeWidth="2.2" />
          <path d="M132 102 C132 82, 176 82, 176 102 Z" fill="#FFE44D" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="128" y="98" width="52" height="7" rx="3.5" fill="#F59E0B" stroke={INK} strokeWidth="2.6" />
          <g className="svg-blink">
            <circle cx="145" cy="114" r="3.4" fill={INK} />
            <circle cx="164" cy="114" r="3.4" fill={INK} />
          </g>
          <circle cx="169" cy="120" r="3.2" fill={INK} />
          <path d="M156 125 Q162 129 167 125" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    </SceneFrame>
  );
}
