"use client";

import React from "react";

export type AvatarId = "ethan" | "sophia" | "jack" | "charlotte" | "marcus" | "elena";

const AVATAR_STYLES: Record<
  AvatarId,
  { bg: string; skin: string; hair: string; shirt: string; hairStyle: "short" | "long" | "bob" | "wavy" }
> = {
  ethan: {
    bg: "from-[#E8E2FF] to-[#D4CEFF]",
    skin: "#EABFA3",
    hair: "#3B2B23",
    shirt: "#23232A",
    hairStyle: "short",
  },
  sophia: {
    bg: "from-[#FFE5EE] to-[#FFD0E1]",
    skin: "#F4CEB8",
    hair: "#8D5E3C",
    shirt: "#2B2B34",
    hairStyle: "long",
  },
  jack: {
    bg: "from-[#E3ECFF] to-[#CAD9FF]",
    skin: "#E9BCA0",
    hair: "#4A3222",
    shirt: "#1E222D",
    hairStyle: "short",
  },
  charlotte: {
    bg: "from-[#FCE7DF] to-[#F7D1C3]",
    skin: "#F3CCB7",
    hair: "#5A3829",
    shirt: "#202026",
    hairStyle: "wavy",
  },
  marcus: {
    bg: "from-[#E4F0FF] to-[#CCDCFF]",
    skin: "#D9A482",
    hair: "#1F1D22",
    shirt: "#2A2B32",
    hairStyle: "short",
  },
  elena: {
    bg: "from-[#F5E4FF] to-[#E6CAFF]",
    skin: "#F5D2BE",
    hair: "#7B4432",
    shirt: "#25252D",
    hairStyle: "bob",
  },
};

export function Avatar({
  id = "ethan",
  size = 40,
  className = "",
}: {
  id?: AvatarId;
  size?: number;
  className?: string;
}) {
  const s = AVATAR_STYLES[id] ?? AVATAR_STYLES.ethan;

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden rounded-full bg-gradient-to-br ${s.bg} ring-2 ring-white/80 dark:ring-white/15 ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        {/* Back hair for long/wavy */}
        {s.hairStyle === "long" && (
          <path d="M16 32c0-11 7-20 16-20s16 9 16 20v20H16V32z" fill={s.hair} />
        )}
        {s.hairStyle === "wavy" && (
          <path d="M15 30c0-11 7.5-19 17-19s17 8 17 19c0 8-2 17-4 21H19c-2-4-4-13-4-21z" fill={s.hair} />
        )}
        {s.hairStyle === "bob" && (
          <path d="M17 30c0-10 6.5-18 15-18s15 8 15 18c0 6-2 12-4 14H21c-2-2-4-8-4-14z" fill={s.hair} />
        )}

        {/* Shoulders / shirt */}
        <path d="M12 64c2-11 9-17 20-17s18 6 20 17H12z" fill={s.shirt} />

        {/* Neck */}
        <rect x="27" y="38" width="10" height="11" rx="4" fill={s.skin} />

        {/* Face */}
        <ellipse cx="32" cy="30" rx="11.5" ry="13.5" fill={s.skin} />

        {/* Eyes & smile */}
        <circle cx="27.5" cy="29.5" r="1.35" fill="#1F1B1D" />
        <circle cx="36.5" cy="29.5" r="1.35" fill="#1F1B1D" />
        <path
          d="M28.5 35.5c1.8 1.6 5.2 1.6 7 0"
          stroke="#9E5E4F"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Front Hair */}
        {s.hairStyle === "short" ? (
          <path
            d="M20 27c0-8 5-14 12-14s12 6 12 14c-1.5-4-4.5-6.5-12-6.5S21.5 23 20 27z"
            fill={s.hair}
          />
        ) : (
          <path
            d="M20 27c1-8 6-13 12-13s11 5 12 13c-3-4-7-6-12-6s-9 2-12 6z"
            fill={s.hair}
          />
        )}
      </svg>
    </div>
  );
}
