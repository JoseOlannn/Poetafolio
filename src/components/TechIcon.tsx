"use client";

import type { ReactNode } from "react";

type IconRenderer = (cls: string) => ReactNode;

function svgWrap(cls: string, color: string, children: ReactNode) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cls}
      style={{ color }}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ICONS: Record<string, IconRenderer> = {
  // --- Lenguajes ---
  python: (cls) =>
    svgWrap(
      cls,
      "#3776AB",
      <>
        <path
          d="M11.9 2.5C8.5 2.5 8.8 4 8.8 4v2.1h3.2v.7H6.8S4 6.5 4 10.1s2.4 3.5 2.4 3.5h1.5v-1.7s-.1-2.4 2.3-2.4h3.9s2.2 0 2.2-2.1V4.7s.3-2.2-4.4-2.2Zm-1.8 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 21.5c3.4 0 3.1-1.5 3.1-1.5v-2.1H12v-.7h5.2s2.8.3 2.8-3.3-2.4-3.5-2.4-3.5h-1.5v1.7s.1 2.4-2.3 2.4H9.9s-2.2 0-2.2 2.1v2.7s-.3 2.2 4.4 2.2Zm1.8-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
          fill="#FFD43B"
        />
      </>
    ),
  typescript: (cls) =>
    svgWrap(
      cls,
      "#3178C6",
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <path d="M6.5 11.2h5.2v1.5H9.9v5.6H8.3v-5.6H6.5v-1.5Z" fill="#fff" />
        <path
          d="M13 16.5c.6.4 1.3.6 2 .6.9 0 1.3-.3 1.3-.8 0-.5-.4-.7-1.4-1.1-1.3-.5-2-1.1-2-2.2 0-1.2 1-2.1 2.6-2.1.8 0 1.5.2 2.1.5l-.5 1.3c-.5-.3-1-.4-1.6-.4-.8 0-1.1.3-1.1.7 0 .5.4.7 1.4 1 1.4.5 2 1.2 2 2.3 0 1.3-1 2.2-2.8 2.2-.9 0-1.8-.2-2.4-.6l.4-1.4Z"
          fill="#fff"
        />
      </>
    ),
  javascript: (cls) =>
    svgWrap(
      cls,
      "#C9A300",
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
        <path
          d="M11 16.7c0 1.3-.8 2-2.1 2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-5H11v5.1Zm2.2-.2c.5.5 1.2.8 2 .8.8 0 1.3-.4 1.3-.9s-.4-.8-1.4-1.2c-1.3-.5-2-1.1-2-2.2 0-1.2 1-2.1 2.5-2.1.9 0 1.6.3 2.2.8l-.8 1.2c-.4-.3-.9-.6-1.4-.6-.7 0-1 .3-1 .7 0 .5.4.7 1.4 1.1 1.3.5 2.1 1.1 2.1 2.3 0 1.3-1 2.2-2.7 2.2-1.2 0-2.1-.4-2.7-1.1l.5-1Z"
          fill="#11131A"
        />
      </>
    ),
  java: (cls) =>
    svgWrap(
      cls,
      "#EA2D2E",
      <>
        <path d="M8.5 16.5c4.5 1 7.2-.2 5.2-1.4m-6.2 3.2c5.4.9 9.5-.2 7.5-1.5" stroke="#EA2D2E" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M12.2 3.5c1.5 1.7-1.6 3.1-.3 4.8m2.6-3.7c.9 1.3-1.2 2.4-.2 3.7" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7.5 11.5h7.8a2.2 2.2 0 0 1 0 4.4H8.8" stroke="#EA2D2E" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  "c/c++": (cls) =>
    svgWrap(
      cls,
      "#00599C",
      <>
        <polygon points="12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2" fill="#00599C" />
        <path d="M11.6 9.3a3.1 3.1 0 1 0 0 5.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14.5 12h3M16 10.5v3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </>
    ),
  php: (cls) =>
    svgWrap(
      cls,
      "#777BB4",
      <>
        <ellipse cx="12" cy="12" rx="9.5" ry="6" fill="#777BB4" />
        <path d="M6.8 14.2V9.8h1.8c1 0 1.5.5 1.5 1.3s-.5 1.3-1.5 1.3H8v1.8H6.8Zm4.2 0V9.5h1.2v1.5h1.2c.9 0 1.4.5 1.4 1.4v1.8h-1.2v-1.6c0-.4-.2-.6-.6-.6h-.8v2.2H11Zm4.7 0V9.8h1.8c1 0 1.5.5 1.5 1.3s-.5 1.3-1.5 1.3h-.6v1.8h-1.2Z" fill="#fff" />
      </>
    ),
  sql: (cls) =>
    svgWrap(
      cls,
      "#336791",
      <>
        <ellipse cx="12" cy="6.2" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 6.2v11.6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),

  // --- Frameworks & Libraries ---
  react: (cls) =>
    svgWrap(
      cls,
      "#0891B2",
      <>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </>
    ),
  "react native": (cls) => ICONS.react(cls),
  "next.js": (cls) =>
    svgWrap(
      cls,
      "#11131A",
      <>
        <circle cx="12" cy="12" r="9.2" fill="#11131A" />
        <path d="M8.8 15.8V8.2l8.5 10.6" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.2 8.2v4.8" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  angular: (cls) =>
    svgWrap(
      cls,
      "#DD0031",
      <>
        <path d="M12 2.5 3.8 5.4l1.3 10.8L12 21.5l6.9-5.3 1.3-10.8L12 2.5Z" fill="#DD0031" />
        <path d="M12 6.2 7.8 16h1.7l.8-2h3.4l.8 2h1.7L12 6.2Zm0 3.3 1.1 3h-2.2l1.1-3Z" fill="#fff" />
      </>
    ),
  "node.js": (cls) =>
    svgWrap(
      cls,
      "#339933",
      <>
        <polygon points="12,2.8 19.8,7.3 19.8,16.7 12,21.2 4.2,16.7 4.2,7.3" stroke="currentColor" strokeWidth="1.8" fill="rgba(51,153,51,0.12)" />
        <path d="M9.5 14.5v-5l5 5v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  nestjs: (cls) =>
    svgWrap(
      cls,
      "#E0234E",
      <>
        <path d="M12 3.2c-4.5 1-7.5 4.7-7.5 9.2 0 4 2.8 7.3 6.8 8.3-1.4-2-1.2-4.7.8-6.4 1.6-1.4 2.2-3.4 1.4-5.4 2.5.8 4.4 3.2 4.4 6.2 0 2.1-.9 4-2.3 5.2 2.3-1.3 3.9-3.9 3.9-6.9 0-5.1-3.3-9.2-7.5-10.2Z" fill="currentColor" />
      </>
    ),
  django: (cls) =>
    svgWrap(
      cls,
      "#0C4B33",
      <>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#0C4B33" />
        <path d="M10.5 7.2v8.2c-1 .2-2 .2-2.6-.1-.8-.4-1.2-1.1-1.2-2.1 0-1.2.8-2 2.2-2.1V7.2h1.6Zm4.2 2.5v4.8c0 1.8-.6 2.9-2 3.5l-1.2-.9c.9-.5 1.4-1.2 1.4-2.4v-5h1.8Z" fill="#fff" />
      </>
    ),
  "tailwind css": (cls) =>
    svgWrap(
      cls,
      "#06B6D4",
      <>
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12Z"
          fill="currentColor"
        />
      </>
    ),
  ionic: (cls) =>
    svgWrap(
      cls,
      "#3880FF",
      <>
        <circle cx="12" cy="12" r="3.4" fill="currentColor" />
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" strokeDasharray="36 10" />
        <circle cx="17.8" cy="6.2" r="1.6" fill="currentColor" />
      </>
    ),
  zustand: (cls) =>
    svgWrap(
      cls,
      "#6B46C1",
      <>
        <circle cx="7.5" cy="7.5" r="2.2" fill="currentColor" />
        <circle cx="16.5" cy="7.5" r="2.2" fill="currentColor" />
        <circle cx="12" cy="13" r="5.8" stroke="currentColor" strokeWidth="1.8" fill="rgba(107,70,193,0.12)" />
        <circle cx="10.2" cy="12.2" r="0.8" fill="currentColor" />
        <circle cx="13.8" cy="12.2" r="0.8" fill="currentColor" />
        <path d="M10.5 14.8c.8.6 2.2.6 3 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </>
    ),
  leaflet: (cls) =>
    svgWrap(
      cls,
      "#199900",
      <>
        <path d="M18.5 4.5C12 4.5 6.5 8.8 6.5 15.2c0 1.4.4 2.8 1 4 4.2.5 11-2.5 11-14.7Z" fill="rgba(25,153,0,0.2)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M6.5 19.5 14 11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  tkinter: (cls) => ICONS.python(cls),

  // --- Databases ---
  postgresql: (cls) =>
    svgWrap(
      cls,
      "#4169E1",
      <>
        <path d="M7.5 9.5c0-3 2-5 4.5-5s4.5 2 4.5 5c0 2.8-1 5.8-2.2 7.5-.7.9-1.5 1.5-2.3 1.5s-1.6-.6-2.3-1.5C8.5 15.3 7.5 12.3 7.5 9.5Z" stroke="currentColor" strokeWidth="1.8" fill="rgba(65,105,225,0.12)" />
        <path d="M5 9.5c0-2.2 1.2-3.8 2.6-4.2M19 9.5c0-2.2-1.2-3.8-2.6-4.2M12 14v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="10.4" cy="9.2" r="0.9" fill="currentColor" />
        <circle cx="13.6" cy="9.2" r="0.9" fill="currentColor" />
      </>
    ),
  mysql: (cls) => ICONS.sql(cls),
  "sql server": (cls) =>
    svgWrap(
      cls,
      "#CC2927",
      <>
        <ellipse cx="12" cy="6.2" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 6.2v11.6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  mongodb: (cls) =>
    svgWrap(
      cls,
      "#47A248",
      <>
        <path d="M12 3.2c2.8 3.2 4.4 6.2 4.4 9.5 0 3.2-1.7 5.7-4.4 7.4-2.7-1.7-4.4-4.2-4.4-7.4 0-3.3 1.6-6.3 4.4-9.5Z" fill="rgba(71,162,72,0.2)" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 9v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  supabase: (cls) =>
    svgWrap(
      cls,
      "#16A34A",
      <>
        <path d="M13.3 20.6c-.5.7-1.6.3-1.6-.6v-6.5h6.7c1.2 0 1.8 1.4 1 2.3l-6.1 4.8ZM10.7 3.4c.5-.7 1.6-.3 1.6.6v6.5H5.6c-1.2 0-1.8-1.4-1-2.3l6.1-4.8Z" fill="currentColor" />
      </>
    ),
  sqlite: (cls) =>
    svgWrap(
      cls,
      "#0F766E",
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" fill="rgba(15,118,110,0.1)" />
        <path d="M8 9h8M8 12h8M8 15h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),

  // --- Data / BI / AI ---
  pandas: (cls) =>
    svgWrap(
      cls,
      "#4F1BF7",
      <>
        <rect x="6" y="4" width="2.4" height="7" rx="0.8" fill="#4F1BF7" />
        <rect x="6" y="13" width="2.4" height="7" rx="0.8" fill="#00D67D" />
        <rect x="10.8" y="8" width="2.4" height="12" rx="0.8" fill="#4F1BF7" />
        <rect x="15.6" y="4" width="2.4" height="7" rx="0.8" fill="#FFE44D" />
        <rect x="15.6" y="13" width="2.4" height="7" rx="0.8" fill="#4F1BF7" />
      </>
    ),
  numpy: (cls) =>
    svgWrap(
      cls,
      "#0284C7",
      <>
        <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" strokeWidth="1.8" fill="rgba(2,132,199,0.12)" />
        <path d="M9 15.2V8.8l6 6.4V8.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  "scikit-learn": (cls) =>
    svgWrap(
      cls,
      "#EA580C",
      <>
        <circle cx="9.5" cy="13" r="5" fill="rgba(234,88,12,0.18)" stroke="#EA580C" strokeWidth="1.7" />
        <circle cx="15.5" cy="9.5" r="4" fill="rgba(56,189,248,0.22)" stroke="#0284C7" strokeWidth="1.7" />
      </>
    ),
  "power bi": (cls) =>
    svgWrap(
      cls,
      "#D97706",
      <>
        <rect x="4.5" y="13" width="3.5" height="7" rx="1" fill="#F59E0B" />
        <rect x="10.2" y="9" width="3.5" height="11" rx="1" fill="#D97706" />
        <rect x="16" y="4.5" width="3.5" height="15.5" rx="1" fill="#B45309" />
      </>
    ),
  jupyter: (cls) =>
    svgWrap(
      cls,
      "#F37626",
      <>
        <ellipse cx="12" cy="12" rx="8.5" ry="4.5" stroke="currentColor" strokeWidth="1.8" transform="rotate(-22 12 12)" />
        <circle cx="6.5" cy="6.2" r="1.4" fill="currentColor" />
        <circle cx="17.5" cy="17.8" r="1.4" fill="currentColor" />
      </>
    ),

  // --- Cloud & DevOps ---
  aws: (cls) =>
    svgWrap(
      cls,
      "#D97706",
      <>
        <path d="M6.5 14.5h11a3.2 3.2 0 0 0 .4-6.4 4.8 4.8 0 0 0-9.2-1.2A3.7 3.7 0 0 0 6.5 14.5Z" stroke="#11131A" strokeWidth="1.7" fill="rgba(217,119,6,0.1)" />
        <path d="M5.5 17.5c4 2.2 9 2.2 13 0" stroke="#EA8C00" strokeWidth="1.9" strokeLinecap="round" />
      </>
    ),
  "microsoft azure": (cls) =>
    svgWrap(
      cls,
      "#0078D4",
      <>
        <path d="M13.2 4.2 6.8 18.8h4.5l4.4-7.4-2.5-7.2Zm1.4 3.4 4.6 11.2h-8.4l3.8-4.5" fill="currentColor" />
      </>
    ),
  "google cloud": (cls) =>
    svgWrap(
      cls,
      "#4285F4",
      <>
        <path d="M7.2 17h9.8a3.8 3.8 0 0 0 .8-7.5A5.4 5.4 0 0 0 7.4 8.2 4.2 4.2 0 0 0 7.2 17Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="12" cy="12.5" r="2" fill="#00D67D" />
      </>
    ),
  "oracle cloud": (cls) =>
    svgWrap(
      cls,
      "#E11D48",
      <>
        <rect x="3.5" y="7.5" width="17" height="9" rx="4.5" stroke="currentColor" strokeWidth="2.2" />
      </>
    ),
  docker: (cls) =>
    svgWrap(
      cls,
      "#2496ED",
      <>
        <rect x="6.5" y="9" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
        <rect x="10" y="9" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
        <rect x="13.5" y="9" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
        <rect x="10" y="5.8" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
        <path d="M3.5 13h14.8c1.2 0 2-.8 2.2-1.8.8.4 1.5.5 2 .3-.3 1.4-1.4 2.4-2.8 2.8-.9 3-3.6 4.7-7.7 4.7-4.8 0-8-2.4-8.5-6Z" fill="currentColor" />
      </>
    ),
  git: (cls) =>
    svgWrap(
      cls,
      "#F05032",
      <>
        <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17" cy="10" r="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 8v8M9 6.5c3 0 5 1 6.5 2.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  github: (cls) =>
    svgWrap(
      cls,
      "#11131A",
      <>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"
          fill="currentColor"
        />
      </>
    ),
  linux: (cls) =>
    svgWrap(
      cls,
      "#CA8A04",
      <>
        <path d="M4 17 8.5 12 4 7" stroke="#11131A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.5 17H20" stroke="#CA8A04" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
  arduino: (cls) =>
    svgWrap(
      cls,
      "#00979D",
      <>
        <path d="M7.5 15.5a3.5 3.5 0 1 1 0-7c2 0 3.3 1.7 4.5 3.5 1.2 1.8 2.5 3.5 4.5 3.5a3.5 3.5 0 1 0 0-7c-2 0-3.3 1.7-4.5 3.5-1.2 1.8-2.5 3.5-4.5 3.5Z" stroke="currentColor" strokeWidth="1.9" />
      </>
    ),
  "microsoft 365": (cls) =>
    svgWrap(
      cls,
      "#D83B01",
      <>
        <rect x="4" y="4" width="7" height="7" rx="1" fill="#F25022" />
        <rect x="13" y="4" width="7" height="7" rx="1" fill="#7FBA00" />
        <rect x="4" y="13" width="7" height="7" rx="1" fill="#00A4EF" />
        <rect x="13" y="13" width="7" height="7" rx="1" fill="#FFB900" />
      </>
    ),
  vercel: (cls) =>
    svgWrap(
      cls,
      "#11131A",
      <>
        <polygon points="12,4 21,19.5 3,19.5" fill="currentColor" />
      </>
    ),
  "red hat": (cls) =>
    svgWrap(
      cls,
      "#EE0000",
      <>
        <path
          d="M15.8 11.8c1 0 2.5-.2 2.5-1.4 0-.1 0-.3-.1-.4l-.6-2.5c-.2-.7-.4-1.1-1.6-1.7-1-.5-3-1.3-3.6-1.3-.6 0-.8.7-1.4.7-.6 0-1.1-.5-1.7-.5-.6 0-1 .4-1.3 1.2l-.7 2.1v.3c0 1.4 4.2 3.5 8.5 3.5Zm3.5.7c.1.7.1 1 .1 1.3 0 1.7-1.9 2.7-4.5 2.7-5.8 0-10.9-3.4-10.9-5.6 0-.4.1-.8.3-1.2-1.8.1-3.3.5-3.3 2 0 2.4 5.7 5.8 11.7 5.8 4.4 0 6.8-1.9 6.8-3.5 0-.8-.1-1.2-.2-1.5Z"
          fill="currentColor"
        />
      </>
    ),
  sre: (cls) =>
    svgWrap(
      cls,
      "#008A52",
      <>
        <path d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.8 7.5 9.9 4.3-1.1 7.5-5.3 7.5-9.9V6.2L12 3Z" stroke="currentColor" strokeWidth="1.8" fill="rgba(0,214,125,0.14)" />
        <path d="M7.5 12h2.2l1.4-2.8 1.8 5.2 1.4-2.4h2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  fastapi: (cls) =>
    svgWrap(
      cls,
      "#009688",
      <>
        <circle cx="12" cy="12" r="9.2" fill="currentColor" />
        <path d="m13 6.2-5 6.6h3.8L11 17.8l5-6.6h-3.8l.8-5Z" fill="#fff" />
      </>
    ),
  xgboost: (cls) =>
    svgWrap(
      cls,
      "#EA580C",
      <>
        <path d="M5 17 10 9l4 4 5-7" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="19" cy="6" r="1.8" fill="#00D67D" />
      </>
    ),
  shap: (cls) =>
    svgWrap(
      cls,
      "#4F1BF7",
      <>
        <rect x="4" y="6" width="9" height="2.6" rx="1.3" fill="#4F1BF7" />
        <rect x="9" y="10.7" width="11" height="2.6" rx="1.3" fill="#00D67D" />
        <rect x="6" y="15.4" width="7" height="2.6" rx="1.3" fill="#EA580C" />
      </>
    ),
  streamlit: (cls) =>
    svgWrap(
      cls,
      "#FF4B4B",
      <>
        <path d="M12 4.5 3.5 9.5 12 19.5l8.5-10L12 4.5Z" fill="rgba(255,75,75,0.18)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M3.5 9.5h17" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  postgis: (cls) =>
    svgWrap(
      cls,
      "#4169E1",
      <>
        <path d="M12 21s6-5.2 6-10.2a6 6 0 1 0-12 0C6 15.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" fill="rgba(65,105,225,0.14)" />
        <circle cx="12" cy="10.8" r="2.1" fill="currentColor" />
      </>
    ),
  redis: (cls) =>
    svgWrap(
      cls,
      "#DC2626",
      <>
        <ellipse cx="12" cy="7.5" rx="7.5" ry="2.6" fill="rgba(220,38,38,0.18)" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4.5 12c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6M4.5 16.2c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  langgraph: (cls) =>
    svgWrap(
      cls,
      "#4F1BF7",
      <>
        <circle cx="6.5" cy="7.5" r="2.3" fill="currentColor" />
        <circle cx="17.5" cy="7.5" r="2.3" fill="#00D67D" />
        <circle cx="12" cy="17" r="2.3" fill="currentColor" />
        <path d="M8.8 7.5h6.4M7.7 9.5l3.2 5.4M16.3 9.5l-3.2 5.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  gemini: (cls) =>
    svgWrap(
      cls,
      "#4285F4",
      <>
        <path d="M12 2.5C12.7 8 16 11.3 21.5 12 16 12.7 12.7 16 12 21.5 11.3 16 8 12.7 2.5 12 8 11.3 11.3 8 12 2.5Z" fill="currentColor" />
      </>
    ),
  mcp: (cls) =>
    svgWrap(
      cls,
      "#11131A",
      <>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="#00D67D" strokeWidth="1.8" />
        <path d="M10.5 7.2h3.2a2.5 2.5 0 0 1 2.5 2.5v3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  discord: (cls) =>
    svgWrap(
      cls,
      "#5865F2",
      <>
        <path d="M18.6 6.3A13.5 13.5 0 0 0 15.2 5l-.4.8a12 12 0 0 0-5.6 0L8.8 5a13.5 13.5 0 0 0-3.4 1.3C3.3 9.6 2.7 12.8 3 16a13.8 13.8 0 0 0 4.2 2.1l.9-1.4a8.8 8.8 0 0 1-1.4-.7l.3-.3a9.8 9.8 0 0 0 10 0l.3.3c-.4.3-.9.5-1.4.7l.9 1.4A13.8 13.8 0 0 0 21 16c.3-3.7-.6-6.9-2.4-9.7ZM9.4 14c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6Zm5.2 0c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6Z" fill="currentColor" />
      </>
    ),
  openai: (cls) =>
    svgWrap(
      cls,
      "#11131A",
      <>
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.7" strokeDasharray="7 3" />
        <polygon points="12,7.5 16,10 16,14 12,16.5 8,14 8,10" stroke="currentColor" strokeWidth="1.6" fill="none" />
      </>
    ),
  "monte carlo": (cls) =>
    svgWrap(
      cls,
      "#008A52",
      <>
        <path d="M4 18V6M4 18h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M6.5 15.5c2-6 3.5-8.5 5.5-8.5s3.5 2.5 5.5 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="7" r="1.5" fill="#4F1BF7" />
      </>
    ),
  "microsoft fabric": (cls) =>
    svgWrap(
      cls,
      "#008A52",
      <>
        <path d="M6 17c0-5 2.5-9.5 9.5-10.5l2.5 3.8C13.5 11.2 12 14 12 18H6Z" fill="#00D67D" />
        <path d="M9 12c0-4 2.5-7 7.5-7.8l1.8 3.2C14.8 8 13.5 10 13.5 12H9Z" fill="#008A52" />
      </>
    ),
  kubernetes: (cls) =>
    svgWrap(
      cls,
      "#326CE5",
      <>
        <polygon points="12,2.8 19.5,7 19.5,17 12,21.2 4.5,17 4.5,7" stroke="currentColor" strokeWidth="1.7" fill="rgba(50,108,229,0.12)" />
        <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 5.5v3.7M12 14.8v3.7M6.8 9l3.2 1.8M14 13.2l3.2 1.8M17.2 9L14 10.8M10 13.2 6.8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  terraform: (cls) =>
    svgWrap(
      cls,
      "#7B42BC",
      <>
        <polygon points="4,4.5 10,8 10,14 4,10.5" fill="currentColor" />
        <polygon points="11.5,8.5 17.5,12 17.5,18 11.5,14.5" fill="#4F1BF7" />
        <polygon points="11.5,1.5 17.5,5 17.5,10.5 11.5,7" fill="currentColor" fillOpacity="0.65" />
      </>
    ),
  "github actions": (cls) =>
    svgWrap(
      cls,
      "#2088FF",
      <>
        <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.5" cy="16" r="3" stroke="#00D67D" strokeWidth="1.8" />
        <path d="M10.8 8h3.5a2.2 2.2 0 0 1 2.2 2.2v2.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  n8n: (cls) =>
    svgWrap(
      cls,
      "#EA4B71",
      <>
        <circle cx="5.5" cy="12" r="2.3" fill="currentColor" />
        <circle cx="12" cy="7.5" r="2.3" fill="#4F1BF7" />
        <circle cx="18.5" cy="16.5" r="2.3" fill="#00D67D" />
        <path d="M7.8 12h2c1.2 0 1.4-4.5 2.2-4.5m2.3 0h.7c1.6 0 1.2 9 3.5 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  "aws s3": (cls) =>
    svgWrap(
      cls,
      "#E25444",
      <>
        <path d="M6 7.5 12 4.5l6 3-1.4 10.2-4.6 2-4.6-2L6 7.5Z" stroke="currentColor" strokeWidth="1.7" fill="rgba(226,84,68,0.14)" strokeLinejoin="round" />
        <ellipse cx="12" cy="7.8" rx="5.5" ry="2" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  "aws lambda": (cls) =>
    svgWrap(
      cls,
      "#FF9900",
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.7" fill="rgba(255,153,0,0.12)" />
        <path d="M8.5 7.5h2.2l4.3 9h-2l-1.9-4.1L9.2 16.5H7.3l2.9-5.8-1.7-3.2Z" fill="currentColor" />
      </>
    ),
  html5: (cls) =>
    svgWrap(
      cls,
      "#E34F26",
      <>
        <polygon points="4.5,3.5 19.5,3.5 18,18.2 12,20.5 6,18.2" stroke="currentColor" strokeWidth="1.7" fill="rgba(227,79,38,0.12)" strokeLinejoin="round" />
        <path d="M8.5 8h7l-.3 2.8H9l.2 2.5h5.6l-.4 3.4-2.4.8-2.4-.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  css3: (cls) =>
    svgWrap(
      cls,
      "#1572B6",
      <>
        <polygon points="4.5,3.5 19.5,3.5 18,18.2 12,20.5 6,18.2" stroke="currentColor" strokeWidth="1.7" fill="rgba(21,114,182,0.12)" strokeLinejoin="round" />
        <path d="M8.5 8h7l-.3 3.2H9.5m5.6 0-.4 4.2-2.7.9-2.7-.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  figma: (cls) =>
    svgWrap(
      cls,
      "#A259FF",
      <>
        <path d="M9.5 4h2.5v5H9.5a2.5 2.5 0 0 1 0-5Zm2.5 0h2.5a2.5 2.5 0 0 1 0 5H12V4Z" fill="#F24E1E" />
        <path d="M9.5 9.5H12v5H9.5a2.5 2.5 0 0 1 0-5Z" fill="#A259FF" />
        <circle cx="14.5" cy="12" r="2.5" fill="#1ABCFE" />
        <path d="M9.5 15H12v2.5a2.5 2.5 0 1 1-2.5-2.5Z" fill="#0ACF83" />
      </>
    ),
  postman: (cls) =>
    svgWrap(
      cls,
      "#FF6C37",
      <>
        <circle cx="12" cy="12" r="8.5" fill="rgba(255,108,55,0.14)" stroke="currentColor" strokeWidth="1.7" />
        <path d="m9.5 14.5 5.5-5.5m-1.8 4.2 2.2-2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  "swagger / openapi": (cls) =>
    svgWrap(
      cls,
      "#85EA2D",
      <>
        <circle cx="12" cy="12" r="8.5" fill="#11131A" />
        <path d="M9.5 8.5c-1.1 0-1.5.7-1.5 1.8 0 .8-.5 1.4-1.2 1.7.7.3 1.2.9 1.2 1.7 0 1.1.4 1.8 1.5 1.8m5-7c1.1 0 1.5.7 1.5 1.8 0 .8.5 1.4 1.2 1.7-.7.3-1.2.9-1.2 1.7 0 1.1-.4 1.8-1.5 1.8" stroke="#85EA2D" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  sqlalchemy: (cls) =>
    svgWrap(
      cls,
      "#D71F00",
      <>
        <ellipse cx="12" cy="6.8" rx="6.5" ry="2.4" stroke="currentColor" strokeWidth="1.7" />
        <path d="M5.5 6.8v4.8c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4V6.8" stroke="currentColor" strokeWidth="1.7" />
        <path d="M7.5 16.5c2 2 7 2 9 0" stroke="#4F1BF7" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  pydantic: (cls) =>
    svgWrap(
      cls,
      "#E92063",
      <>
        <path d="M12 3.5 19 7v5c0 4.2-3 7.3-7 8.5-4-1.2-7-4.3-7-8.5V7l7-3.5Z" stroke="currentColor" strokeWidth="1.7" fill="rgba(233,32,99,0.12)" />
        <path d="m9 12 2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  "progressive web apps (pwa)": (cls) =>
    svgWrap(
      cls,
      "#5A0FC8",
      <>
        <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="m8 14 2.2-4.5L12 13l1.8-3.5L16 14" stroke="#00D67D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  pwa: (cls) =>
    svgWrap(
      cls,
      "#5A0FC8",
      <>
        <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="m8 14 2.2-4.5L12 13l1.8-3.5L16 14" stroke="#00D67D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  "docker compose": (cls) =>
    svgWrap(
      cls,
      "#2496ED",
      <>
        <rect x="4" y="9" width="4" height="4" rx="0.8" fill="currentColor" />
        <rect x="9.5" y="9" width="4" height="4" rx="0.8" fill="currentColor" />
        <rect x="9.5" y="4" width="4" height="4" rx="0.8" fill="#4F1BF7" />
        <rect x="15" y="9" width="4" height="4" rx="0.8" fill="currentColor" />
        <path d="M3.5 15.5h17c-.6 2.7-3.2 4-7.5 4-4.8 0-8.5-1.5-9.5-4Z" fill="currentColor" />
      </>
    ),
  "dax & power query": (cls) =>
    svgWrap(
      cls,
      "#B48600",
      <>
        <rect x="4.5" y="13" width="3.5" height="6.5" rx="1" fill="#F2C811" />
        <rect x="10.2" y="9" width="3.5" height="10.5" rx="1" fill="#D99B00" />
        <rect x="16" y="4.5" width="3.5" height="15" rx="1" fill="#4F1BF7" />
      </>
    ),
  "etl / elt": (cls) =>
    svgWrap(
      cls,
      "#008A52",
      <>
        <circle cx="6" cy="12" r="2.2" fill="#4F1BF7" />
        <circle cx="18" cy="12" r="2.2" fill="#00D67D" />
        <path d="M8.5 12h7M13.5 9.5 16 12l-2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  "lakehouse architecture": (cls) =>
    svgWrap(
      cls,
      "#008A52",
      <>
        <path d="M4.5 10.5 12 4.5l7.5 6" stroke="#4F1BF7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="12" cy="14" rx="6.5" ry="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M5.5 14v3.2c0 1.2 2.9 2.2 6.5 2.2s6.5-1 6.5-2.2V14" stroke="currentColor" strokeWidth="1.7" />
      </>
    ),
  "apis rest": (cls) =>
    svgWrap(
      cls,
      "#4F1BF7",
      <>
        <path d="M7.5 8 4 12l3.5 4M16.5 8 20 12l-3.5 4M13.2 6.5l-2.4 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  "rest apis": (cls) =>
    svgWrap(
      cls,
      "#4F1BF7",
      <>
        <path d="M7.5 8 4 12l3.5 4M16.5 8 20 12l-3.5 4M13.2 6.5l-2.4 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
};

function renderGenericCategory(key: string, cls: string): ReactNode {
  if (
    key.includes("inteligencia artificial") ||
    key.includes("artificial intelligence") ||
    key.includes("machine learning") ||
    key.includes("asistente ia") ||
    key.includes("ai assistant") ||
    key.includes("ai-assisted") ||
    key.includes("generativ") ||
    key === "ml"
  ) {
    return svgWrap(
      cls,
      "#4F1BF7",
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(79,27,247,0.12)" />
        <circle cx="18.5" cy="17.5" r="1.5" fill="#00D67D" />
      </>
    );
  }

  if (key.includes("data") || key.includes("business intelligence")) {
    return svgWrap(
      cls,
      "#008A52",
      <>
        <path d="M4 19h16M7 16v-4M12 16V8M17 16V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  if (key.includes("cloud") || key.includes("container")) {
    return svgWrap(
      cls,
      "#0284C7",
      <>
        <path d="M6.5 17h11a3.5 3.5 0 0 0 .5-7A5 5 0 0 0 8.2 8.5 4 4 0 0 0 6.5 17Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </>
    );
  }

  if (key.includes("ci/cd") || key.includes("iac") || key.includes("automat")) {
    return svgWrap(
      cls,
      "#4F1BF7",
      <>
        <path d="M12 4v3m0 10v3M4 12h3m10 0h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      </>
    );
  }

  if (key.includes("mobile") || key.includes("offline")) {
    return svgWrap(
      cls,
      "#11131A",
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M11 17.5h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    );
  }

  if (key.includes("scrum") || key.includes("kanban") || key.includes("rbac") || key.includes("arquitect") || key.includes("architect") || key.includes("system") || key.includes("sistema")) {
    return svgWrap(
      cls,
      "#4F1BF7",
      <>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="#00D67D" />
      </>
    );
  }

  // Fallback limpio de código
  return svgWrap(
    cls,
    "#52586B",
    <>
      <polyline points="15 18 20 12 15 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="9 6 4 12 9 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export default function TechIcon({
  name,
  className = "h-3.5 w-3.5 shrink-0",
}: {
  name: string;
  className?: string;
}) {
  const key = name.toLowerCase().trim();
  const exact = ICONS[key];
  if (exact) return <>{exact(className)}</>;
  return <>{renderGenericCategory(key, className)}</>;
}
