"use client";

import { useLanguage } from "@/context/LanguageContext";

const INK = "#11131A";

/**
 * Mascota lobito "Chuy" saludando en círculo amarillo halftone (Contacto)
 */
export function WavingMascot() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="group flex flex-col items-center">
      {/* Floating Speech Bubble */}
      <div className="svg-float-bubble relative mb-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink shadow-[3px_3px_0_#11131A]">
        {isEn ? "LET'S BUILD SOMETHING!" : "¡HABLEMOS DE TU PROYECTO!"}
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      <svg
        viewBox="18 22 244 180"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-full max-w-[270px] transition-transform duration-300 group-hover:scale-[1.03]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="ht-wave" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.4" fill={INK} fillOpacity="0.14" />
          </pattern>
        </defs>

        {/* Canary Yellow Halftone Circle */}
        <circle cx="140" cy="116" r="76" fill="#FFE44D" stroke={INK} strokeWidth="3.2" />
        <circle cx="140" cy="116" r="74" fill="url(#ht-wave)" />

        {/* Comic Sparkles ✦ */}
        <path
          d="M46 66 L50 76 L60 80 L50 84 L46 94 L42 84 L32 80 L42 76 Z"
          fill="#00D67D"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
          className="svg-sparkle"
        />
        <path
          d="M234 62 L237 70 L245 73 L237 76 L234 84 L231 76 L223 73 L231 70 Z"
          fill="#4F1BF7"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
          className="svg-sparkle"
          style={{ animationDelay: "0.6s" }}
        />

        {/* Ground contact shadow */}
        <ellipse cx="140" cy="186" rx="34" ry="5.5" fill={INK} fillOpacity="0.18" />

        {/* Whole Mascot Subtle Bounce Container */}
        <g className="svg-bob">
          {/* Fluffy Wagging Tail */}
          <g className="svg-tail-l">
            <path
              d="M122 162 C90 156, 78 130, 90 116 C100 116, 110 132, 118 152 Z"
              fill="#64748B"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M90 116 C97 116, 102 122, 104 128 C96 130, 90 127, 86 123 C87 120, 88 118, 90 116 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>

          {/* Left Resting Arm */}
          <path
            d="M116 134 C104 140, 102 158, 112 162 C119 164, 123 156, 124 146 Z"
            fill="#64748B"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Right Waving Arm (tight pivot inside shoulder) */}
          <g className="svg-wave-r">
            <path
              d="M154 136 C168 133, 180 121, 186 109 C190 101, 199 105, 195 115 C189 130, 175 144, 158 147 Z"
              fill="#64748B"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <circle cx="190" cy="110" r="7.2" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <line x1="188" y1="106" x2="188" y2="109" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <line x1="192" y1="107" x2="191" y2="110" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Body & Feet */}
          <ellipse cx="140" cy="152" rx="26" ry="28" fill="#64748B" stroke={INK} strokeWidth="3.2" />
          <ellipse cx="140" cy="157" rx="15" ry="17" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <path d="M122 128 Q140 138 158 128 L140 143 Z" fill="#00D67D" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="124" cy="180" rx="10.5" ry="7" fill="#94A3B8" stroke={INK} strokeWidth="3" />
          <ellipse cx="156" cy="180" rx="10.5" ry="7" fill="#94A3B8" stroke={INK} strokeWidth="3" />

          {/* Gentle Tilting Head Group */}
          <g className="svg-head">
            <polygon points="114,84 106,52 132,72" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="114,78 110,60 126,72" fill="#E2E8F0" stroke={INK} strokeWidth="2" />
            <polygon points="166,84 174,52 148,72" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="166,78 170,60 154,72" fill="#E2E8F0" stroke={INK} strokeWidth="2" />

            <ellipse cx="140" cy="98" rx="34" ry="29" fill="#64748B" stroke={INK} strokeWidth="3.2" />
            <path
              d="M107 102 Q124 92 140 99 Q156 92 173 102 C170 120, 156 127, 140 127 C124 127, 110 120, 107 102 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="2.8"
            />

            {/* Exact In-Place Blinking Eyes */}
            <g className="svg-blink">
              <circle cx="127" cy="96" r="5" fill={INK} />
              <circle cx="128.5" cy="94.2" r="1.8" fill="#FFFFFF" />
              <circle cx="153" cy="96" r="5" fill={INK} />
              <circle cx="154.5" cy="94.2" r="1.8" fill="#FFFFFF" />
            </g>

            <ellipse cx="117" cy="106" rx="4.2" ry="2.4" fill="#FB7185" fillOpacity="0.55" />
            <ellipse cx="163" cy="106" rx="4.2" ry="2.4" fill="#FB7185" fillOpacity="0.55" />
            <ellipse cx="140" cy="105" rx="5.5" ry="3.8" fill={INK} />
            <path d="M132 112 Q140 123 148 112 Z" fill="#FB7185" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Escena rica de equipo (3 personajes detallados con código, café y datos, estilo CVforge captura 2)
 */
export function TeamPicnicScene() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="group flex w-full flex-col items-center">
      {/* Floating Speech Bubble */}
      <div className="svg-float-bubble relative mb-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink shadow-[3px_3px_0_#11131A]">
        {isEn ? "CODE, DATA & DESIGN!" : "¡CÓDIGO, DATOS Y DISEÑO!"}
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      <svg
        viewBox="12 10 296 174"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-full max-w-[370px] transition-transform duration-300 group-hover:scale-[1.02]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="ht-team" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#CBD5E1" fillOpacity="0.6" />
          </pattern>
        </defs>

        {/* Sun with Slow Spinning Comic Rays */}
        <g className="svg-spin">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="48"
              y1="20"
              x2="48"
              y2="25"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={`rotate(${deg} 48 42)`}
            />
          ))}
        </g>
        <circle cx="48" cy="42" r="13" fill="#FFE44D" stroke={INK} strokeWidth="3" />

        {/* Sparkle ✦ & Drifting Cloud */}
        <path
          d="M114 34 L116.5 40 L122.5 42.5 L116.5 45 L114 51 L111.5 45 L105.5 42.5 L111.5 40 Z"
          fill="#4F1BF7"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
          className="svg-sparkle"
        />

        <path
          d="M236 48 H274 C280 48, 284 40, 277 36 C276 26, 260 25, 256 34 C248 30, 238 37, 236 48 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
          className="svg-drift"
        />

        {/* Emerald Hill + Grass Tufts */}
        <path d="M18 166 Q160 88 302 166 Z" fill="#00D67D" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M40 156 L44 148 M46 156 L50 150" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M270 156 L274 148 M276 156 L280 150" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

        {/* Character 1: Software Architect (Left, Indigo Hoodie) */}
        <g className="svg-bob-sm">
          <path d="M58 100 C51 124, 56 138, 66 142 L98 142 C108 138, 113 124, 106 100 Z" fill="#1E1B2E" stroke={INK} strokeWidth="3" />
          <path d="M58 154 C58 120, 106 120, 106 154 Z" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" />
          <path d="M74 126 Q82 134 90 126" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="82" cy="105" r="21" fill="#F5C097" stroke={INK} strokeWidth="3.2" />
          <path d="M61 101 C65 82, 99 82, 103 101 C94 92, 70 92, 61 101 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.8" />
          <g className="svg-blink">
            <circle cx="75" cy="106" r="2.8" fill={INK} />
            <circle cx="89" cy="106" r="2.8" fill={INK} />
          </g>
          <ellipse cx="70" cy="112" rx="3.4" ry="2" fill="#FB7185" fillOpacity="0.5" />
          <ellipse cx="94" cy="112" rx="3.4" ry="2" fill="#FB7185" fillOpacity="0.5" />
          <path d="M77 115 Q82 120 87 115" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Character 2: Lead Engineer with Round Glasses (Center, Canary Sweater) */}
        <g className="svg-bob-sm" style={{ animationDelay: "0.4s" }}>
          <path d="M132 154 C132 118, 188 118, 188 154 Z" fill="#FFE44D" stroke={INK} strokeWidth="3.2" />
          <path d="M150 124 Q160 132 170 124" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="160" cy="102" r="22" fill="#E8AE82" stroke={INK} strokeWidth="3.2" />
          <path d="M138 96 C142 76, 178 76, 182 96 C170 87, 150 87, 138 96 Z" fill="#2A2135" stroke={INK} strokeWidth="2.8" />
          <circle cx="151" cy="102" r="7.5" fill="#FFFFFF" fillOpacity="0.3" stroke={INK} strokeWidth="2.5" />
          <circle cx="169" cy="102" r="7.5" fill="#FFFFFF" fillOpacity="0.3" stroke={INK} strokeWidth="2.5" />
          <line x1="158.5" y1="102" x2="161.5" y2="102" stroke={INK} strokeWidth="2.5" />
          <g className="svg-blink" style={{ animationDelay: "0.6s" }}>
            <circle cx="151" cy="102" r="2.6" fill={INK} />
            <circle cx="169" cy="102" r="2.6" fill={INK} />
          </g>
          <path d="M155 113 Q160 118 165 113" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Character 3: Data & Cloud Builder waving gently (Right, Coral Jacket) */}
        <g className="svg-bob-sm" style={{ animationDelay: "0.8s" }}>
          <g className="svg-wave-l">
            <path
              d="M218 134 C206 130, 198 118, 196 108 C195 101, 203 99, 207 107 C210 116, 215 123, 224 128 Z"
              fill="#FF7A59"
              stroke={INK}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="201" cy="106" r="5.5" fill="#D99B72" stroke={INK} strokeWidth="2.6" />
          </g>

          <path d="M212 154 C212 120, 262 120, 262 154 Z" fill="#FF7A59" stroke={INK} strokeWidth="3.2" />
          <circle cx="237" cy="105" r="21" fill="#D99B72" stroke={INK} strokeWidth="3.2" />
          <circle cx="225" cy="87" r="8.5" fill="#181524" stroke={INK} strokeWidth="2.8" />
          <circle cx="238" cy="84" r="9.5" fill="#181524" stroke={INK} strokeWidth="2.8" />
          <circle cx="250" cy="88" r="8.5" fill="#181524" stroke={INK} strokeWidth="2.8" />
          <g className="svg-blink" style={{ animationDelay: "1.1s" }}>
            <circle cx="230" cy="106" r="2.8" fill={INK} />
            <circle cx="244" cy="106" r="2.8" fill={INK} />
          </g>
          <path d="M232 115 Q237 120 242 115" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Checkered Picnic Blanket + Glowing Emerald Laptop + Steaming Coffee + Basket */}
        <path d="M32 178 L66 146 H254 L288 178 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M36 176 L68 148 H252 L284 176 Z" fill="url(#ht-team)" />

        {/* Glowing Coffee Mug + Calm Steam */}
        <path
          d="M90 132 Q93 127 90 123 M97 132 Q100 127 97 123"
          stroke="#4F1BF7"
          strokeWidth="2"
          strokeLinecap="round"
          className="svg-steam"
        />
        <rect x="84" y="136" width="18" height="17" rx="4" fill="#FFE44D" stroke={INK} strokeWidth="2.6" />
        <path d="M102 140 C107 140, 107 149, 102 149" stroke={INK} strokeWidth="2.4" />

        {/* Center Laptop */}
        <rect x="136" y="136" width="48" height="25" rx="4.5" fill={INK} stroke={INK} strokeWidth="2.6" />
        <rect x="140" y="140" width="40" height="16" rx="2" fill="#00D67D" />
        <path d="M153 145 L149 148 L153 151 M167 145 L171 148 L167 151" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M130 162 H190 L194 167 H126 Z" fill="#E2E8F0" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

        {/* Mini Picnic Basket */}
        <rect x="242" y="138" width="26" height="18" rx="4" fill="#F59E0B" stroke={INK} strokeWidth="2.6" />
        <path d="M248 138 C248 128, 262 128, 262 138" stroke={INK} strokeWidth="2.6" fill="none" />
        <line x1="242" y1="145" x2="268" y2="145" stroke={INK} strokeWidth="2" />
      </svg>

      {/* Bottom neo-brutalist pill */}
      <span className="mt-1 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        FULL STACK · IA · CLOUD
      </span>
    </div>
  );
}

/**
 * Mini búho graduado bold-ink para la sección de Certificaciones
 */
export function ScholarOwlBadge() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="group inline-flex flex-col items-center">
      <div className="svg-float-bubble relative mb-1 rounded-full border-2 border-ink bg-white px-3 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        {isEn ? "15 VERIFIED!" : "¡15 VERIFICADOS!"}
        <span
          aria-hidden
          className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      <svg
        viewBox="16 14 148 106"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-[142px] transition-transform duration-300 group-hover:scale-105"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="ht-scholar" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.2" fill={INK} fillOpacity="0.14" />
          </pattern>
        </defs>

        <circle cx="90" cy="66" r="46" fill="#FFE44D" stroke={INK} strokeWidth="3" />
        <circle cx="90" cy="66" r="44" fill="url(#ht-scholar)" />

        {/* Sparkle ✦ */}
        <path
          d="M34 44 L36 50 L42 52 L36 54 L34 60 L32 54 L26 52 L32 50 Z"
          fill="#00D67D"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
          className="svg-sparkle"
        />

        {/* Animated Owl Group */}
        <g className="svg-bob-sm">
          <ellipse cx="90" cy="78" rx="28" ry="30" fill="#4F1BF7" stroke={INK} strokeWidth="3" />
          <ellipse cx="90" cy="86" rx="17" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Gentle Waving Wing */}
          <ellipse
            cx="60"
            cy="78"
            rx="7"
            ry="15"
            fill="#3B12B8"
            stroke={INK}
            strokeWidth="2.8"
            className="svg-wave-l"
          />
          <ellipse cx="120" cy="82" rx="7" ry="15" fill="#3B12B8" stroke={INK} strokeWidth="2.8" transform="rotate(-14 120 82)" />

          {/* Round Glasses & In-Place Blinking Eyes */}
          <circle cx="79" cy="62" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <circle cx="101" cy="62" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <line x1="89.5" y1="62" x2="90.5" y2="62" stroke={INK} strokeWidth="2.8" />
          <g className="svg-blink">
            <circle cx="79" cy="62" r="3.6" fill={INK} />
            <circle cx="80" cy="60.8" r="1.2" fill="#FFFFFF" />
            <circle cx="101" cy="62" r="3.6" fill={INK} />
            <circle cx="102" cy="60.8" r="1.2" fill="#FFFFFF" />
          </g>
          <polygon points="86,67 94,67 90,73" fill="#F59E0B" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

          {/* Graduation Cap (Birrete) with Connected Swaying Tassel */}
          <polygon points="90,26 122,38 90,50 58,38" fill={INK} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="74" y="42" width="32" height="8" rx="3" fill={INK} />
          <line x1="90" y1="38" x2="118" y2="39" stroke="#FFE44D" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="90" cy="38" r="2.2" fill="#FFE44D" />
          <g className="svg-tassel">
            <line x1="118" y1="39" x2="120" y2="55" stroke="#FFE44D" strokeWidth="2.8" strokeLinecap="round" />
            <polygon points="116,55 124,55 122,61 118,61" fill="#FFE44D" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}
