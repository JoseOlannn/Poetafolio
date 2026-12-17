"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const INK = "#11131A";

/**
 * Mascota lobito/zorrito saludando en círculo amarillo halftone (estilo CVforge captura 1)
 */
export function WavingMascot() {
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const isEn = language === "en";

  return (
    <div className="group flex flex-col items-center">
      {/* Speech Bubble */}
      <div className="relative mb-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        {isEn ? "LET'S BUILD SOMETHING!" : "¡HABLEMOS DE TU PROYECTO!"}
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      <svg
        viewBox="0 0 280 205"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-full max-w-[235px] transition-transform duration-300 group-hover:scale-[1.03]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="ht-wave" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.4" fill={INK} fillOpacity="0.14" />
          </pattern>
        </defs>

        {/* Canary Yellow Halftone Circle */}
        <circle cx="140" cy="112" r="74" fill="#FFE44D" stroke={INK} strokeWidth="3.2" />
        <circle cx="140" cy="112" r="72" fill="url(#ht-wave)" />

        {/* Comic Sparkles ✦ */}
        <motion.path
          d="M52 66 L56 76 L66 80 L56 84 L52 94 L48 84 L38 80 L48 76 Z"
          fill="#00D67D"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
          style={{ transformOrigin: "52px 80px" }}
          animate={reduced ? undefined : { scale: [1, 1.18, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M228 64 L231 72 L239 75 L231 78 L228 86 L225 78 L217 75 L225 72 Z"
          fill="#4F1BF7"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
          style={{ transformOrigin: "228px 75px" }}
          animate={reduced ? undefined : { scale: [1, 1.2, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />

        {/* Fluffy Wagging Tail */}
        <motion.path
          d="M110 158 C82 152, 74 128, 86 116 C96 120, 104 134, 112 148"
          fill="#64748B"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
          style={{ transformOrigin: "110px 158px" }}
          animate={reduced ? undefined : { rotate: [-6, 10, -6] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Body & Feet */}
        <ellipse cx="140" cy="148" rx="28" ry="30" fill="#64748B" stroke={INK} strokeWidth="3.2" />
        <ellipse cx="140" cy="154" rx="16" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
        <ellipse cx="124" cy="178" rx="10" ry="7" fill="#94A3B8" stroke={INK} strokeWidth="3" />
        <ellipse cx="156" cy="178" rx="10" ry="7" fill="#94A3B8" stroke={INK} strokeWidth="3" />

        {/* Left resting arm */}
        <ellipse cx="110" cy="144" rx="8" ry="13" fill="#64748B" stroke={INK} strokeWidth="3" transform="rotate(18 110 144)" />

        {/* Right Waving Arm */}
        <motion.g
          style={{ transformOrigin: "164px 136px" }}
          animate={reduced ? undefined : { rotate: [0, -24, 8, -24, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <ellipse cx="182" cy="122" rx="8" ry="15" fill="#64748B" stroke={INK} strokeWidth="3" transform="rotate(-38 182 122)" />
          <circle cx="192" cy="110" r="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
        </motion.g>

        {/* Wolf/Fox Ears */}
        <polygon points="114,82 106,50 132,70" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="114,76 110,58 126,70" fill="#E2E8F0" stroke={INK} strokeWidth="2" />
        <polygon points="166,82 174,50 148,70" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="166,76 170,58 154,70" fill="#E2E8F0" stroke={INK} strokeWidth="2" />

        {/* Head & Cream Face Mask */}
        <ellipse cx="140" cy="96" rx="34" ry="29" fill="#64748B" stroke={INK} strokeWidth="3.2" />
        <path
          d="M107 100 Q124 90 140 97 Q156 90 173 100 C170 118, 156 125, 140 125 C124 125, 110 118, 107 100 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.8"
        />

        {/* Expressive Blinking Eyes */}
        <motion.g
          style={{ transformOrigin: "140px 94px" }}
          animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
        >
          <circle cx="127" cy="94" r="5" fill={INK} />
          <circle cx="128.5" cy="92.2" r="1.8" fill="#FFFFFF" />
          <circle cx="153" cy="94" r="5" fill={INK} />
          <circle cx="154.5" cy="92.2" r="1.8" fill="#FFFFFF" />
        </motion.g>

        {/* Nose & Happy Open Smile */}
        <ellipse cx="140" cy="103" rx="5.5" ry="3.8" fill={INK} />
        <path d="M132 110 Q140 121 148 110 Z" fill="#FB7185" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/**
 * Escena de equipo (3 personajes juntos sobre colina esmeralda, estilo CVforge captura 2)
 */
export function TeamPicnicScene() {
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const isEn = language === "en";

  return (
    <div className="group flex flex-col items-center">
      {/* Top comic speech pill */}
      <div className="relative mb-2 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        {isEn ? "CODE, DATA & DESIGN!" : "¡CÓDIGO, DATOS Y DISEÑO!"}
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      <svg
        viewBox="0 0 320 185"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-full max-w-[300px] transition-transform duration-300 group-hover:scale-[1.03]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="ht-team" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#CBD5E1" fillOpacity="0.65" />
          </pattern>
        </defs>

        {/* Sun & Cloud */}
        <motion.circle
          cx="52"
          cy="44"
          r="14"
          fill="#FFE44D"
          stroke={INK}
          strokeWidth="3"
          animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "52px 44px" }}
        />
        <motion.path
          d="M242 52 H276 C282 52, 286 44, 279 40 C278 30, 263 29, 259 38 C252 34, 244 41, 242 52 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
          animate={reduced ? undefined : { x: [0, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Emerald Hill */}
        <path d="M24 166 Q160 94 296 166 Z" fill="#00D67D" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

        {/* Character 1: Software Architect (Left, Indigo) */}
        <g>
          <path d="M62 152 C62 118, 108 118, 108 152 Z" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" />
          <path d="M62 104 C56 126, 62 134, 72 136 L98 136 C108 134, 114 126, 108 104 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.8" />
          <circle cx="85" cy="108" r="20" fill="#F5C097" stroke={INK} strokeWidth="3.2" />
          <path d="M65 104 C69 86, 101 86, 105 104 C96 96, 74 96, 65 104 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.8" />
          <circle cx="78" cy="108" r="2.5" fill={INK} />
          <circle cx="92" cy="108" r="2.5" fill={INK} />
          <path d="M80 116 Q85 121 90 116" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Character 2: Lead Engineer with Glasses (Center, Canary Yellow) */}
        <g>
          <path d="M134 152 C134 116, 186 116, 186 152 Z" fill="#FFE44D" stroke={INK} strokeWidth="3.2" />
          <circle cx="160" cy="104" r="21" fill="#E8AE82" stroke={INK} strokeWidth="3.2" />
          <path d="M139 98 C142 80, 178 80, 181 98 C170 90, 150 90, 139 98 Z" fill="#2A2135" stroke={INK} strokeWidth="2.8" />
          {/* Round glasses */}
          <circle cx="151" cy="104" r="7" fill="#FFFFFF" fillOpacity="0.25" stroke={INK} strokeWidth="2.5" />
          <circle cx="169" cy="104" r="7" fill="#FFFFFF" fillOpacity="0.25" stroke={INK} strokeWidth="2.5" />
          <line x1="158" y1="104" x2="162" y2="104" stroke={INK} strokeWidth="2.5" />
          <circle cx="151" cy="104" r="2.4" fill={INK} />
          <circle cx="169" cy="104" r="2.4" fill={INK} />
          <path d="M155 114 Q160 119 165 114" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Character 3: Data & Cloud Builder waving (Right, Emerald-Deep / Coral) */}
        <g>
          <path d="M210 152 C210 118, 258 118, 258 152 Z" fill="#FF7A59" stroke={INK} strokeWidth="3.2" />
          {/* Waving arm */}
          <motion.g
            style={{ transformOrigin: "212px 134px" }}
            animate={reduced ? undefined : { rotate: [0, 18, -6, 18, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M212 134 L196 116" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M212 134 L196 116" stroke="#D99B72" strokeWidth="4.5" strokeLinecap="round" />
          </motion.g>
          <circle cx="234" cy="108" r="20" fill="#D99B72" stroke={INK} strokeWidth="3.2" />
          <circle cx="223" cy="90" r="8" fill="#181524" stroke={INK} strokeWidth="2.6" />
          <circle cx="235" cy="87" r="9" fill="#181524" stroke={INK} strokeWidth="2.6" />
          <circle cx="246" cy="91" r="8" fill="#181524" stroke={INK} strokeWidth="2.6" />
          <circle cx="227" cy="108" r="2.5" fill={INK} />
          <circle cx="241" cy="108" r="2.5" fill={INK} />
          <path d="M229 116 Q234 121 239 116" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Checkered Picnic Blanket + Mini Laptop + Coffee */}
        <path d="M44 176 L72 148 H248 L276 176 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M48 174 L74 150 H246 L272 174 Z" fill="url(#ht-team)" />
        {/* Mini laptop */}
        <rect x="138" y="142" width="44" height="22" rx="4" fill="#11131A" stroke={INK} strokeWidth="2.5" />
        <rect x="142" y="145" width="36" height="14" rx="2" fill="#00D67D" />
        {/* Coffee cup */}
        <rect x="242" y="144" width="16" height="16" rx="4" fill="#FFE44D" stroke={INK} strokeWidth="2.5" />
      </svg>

      {/* Bottom neo-brutalist pill */}
      <span className="-mt-2 rounded-full border-2 border-ink bg-white px-3 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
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
  const reduced = useReducedMotion();
  const isEn = language === "en";

  return (
    <div className="group inline-flex flex-col items-center">
      <div className="relative mb-1 rounded-full border-2 border-ink bg-white px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        {isEn ? "15 VERIFIED!" : "¡15 VERIFICADOS!"}
        <span
          aria-hidden
          className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      <svg
        viewBox="0 0 180 120"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-[132px] transition-transform duration-300 group-hover:scale-105"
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
        <motion.path
          d="M34 44 L36 50 L42 52 L36 54 L34 60 L32 54 L26 52 L32 50 Z"
          fill="#00D67D"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
          style={{ transformOrigin: "34px 52px" }}
          animate={reduced ? undefined : { scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Owl body & belly */}
        <ellipse cx="90" cy="78" rx="28" ry="30" fill="#4F1BF7" stroke={INK} strokeWidth="3" />
        <ellipse cx="90" cy="86" rx="17" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

        {/* Waving Wing */}
        <motion.ellipse
          cx="58"
          cy="78"
          rx="7"
          ry="15"
          fill="#3B12B8"
          stroke={INK}
          strokeWidth="2.8"
          style={{ transformOrigin: "64px 72px" }}
          animate={reduced ? undefined : { rotate: [0, 18, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <ellipse cx="122" cy="82" rx="7" ry="15" fill="#3B12B8" stroke={INK} strokeWidth="2.8" transform="rotate(-14 122 82)" />

        {/* Round Glasses & Blinking Eyes */}
        <circle cx="79" cy="62" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
        <circle cx="101" cy="62" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
        <line x1="89.5" y1="62" x2="90.5" y2="62" stroke={INK} strokeWidth="2.8" />
        <motion.g
          style={{ transformOrigin: "90px 62px" }}
          animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
        >
          <circle cx="79" cy="62" r="3.6" fill={INK} />
          <circle cx="80" cy="60.8" r="1.2" fill="#FFFFFF" />
          <circle cx="101" cy="62" r="3.6" fill={INK} />
          <circle cx="102" cy="60.8" r="1.2" fill="#FFFFFF" />
        </motion.g>
        <polygon points="86,67 94,67 90,73" fill="#F59E0B" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

        {/* Graduation Cap (Birrete) */}
        <polygon points="90,26 122,38 90,50 58,38" fill={INK} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="74" y="42" width="32" height="8" rx="3" fill={INK} />
        <motion.g
          style={{ transformOrigin: "118px 39px" }}
          animate={reduced ? undefined : { rotate: [-6, 8, -6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <line x1="118" y1="39" x2="122" y2="54" stroke="#FFE44D" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="122" cy="56" r="3.5" fill="#FFE44D" stroke={INK} strokeWidth="1.8" />
        </motion.g>
      </svg>
    </div>
  );
}

