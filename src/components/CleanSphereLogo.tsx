"use client";

import { useId } from "react";

interface CleanSphereLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function CleanSphereLogo({
  variant = "light",
  size = "md",
}: CleanSphereLogoProps) {
  const uid = useId().replace(/:/g, "");
  const blueId = `cs-blue-${uid}`;
  const greenId = `cs-green-${uid}`;
  const iconPx = size === "sm" ? 34 : 40;

  const sizeClasses =
    size === "sm" ? "h-8 w-8 sm:h-[34px] sm:w-[34px]" : "h-8 w-8 sm:h-10 sm:w-10";

  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 select-none">
      <svg
        width={iconPx}
        height={iconPx}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${sizeClasses}`}
      >
        <defs>
          <linearGradient id={blueId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0284c7" />
            <stop offset="1" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id={greenId} x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#059669" />
            <stop offset="1" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path
          d="M50 6 A44 44 0 1 0 88 68"
          stroke={`url(#${blueId})`}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M50 94 A44 44 0 0 0 88 32"
          stroke={`url(#${greenId})`}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          opacity="0.95"
        />
        <path d="M88 18 L88 36 L71 29 Z" fill="#0284c7" />
        <path
          d="M62 22 C42 30 32 46 34 68 C54 66 68 52 70 30 C70 26 66 21 62 22 Z"
          fill={`url(#${greenId})`}
        />
        <path
          d="M38 64 C48 50 58 40 68 32"
          stroke="#ecfdf5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            size === "sm" ? "text-[16px] sm:text-[17px]" : "text-[16px] sm:text-[21px]"
          } ${variant === "dark" ? "text-white" : "text-slate-900"}`}
        >
          Clean<span className="text-sky-600">Sphere</span>
        </span>
        <span
          className={`mt-0.5 font-semibold tracking-[0.11em] sm:tracking-[0.16em] uppercase whitespace-nowrap ${
            size === "sm" ? "text-[7px] sm:text-[8px]" : "text-[7px] sm:text-[9px]"
          } ${variant === "dark" ? "text-slate-400" : "text-slate-500"}`}
        >
          Innovations Pvt. Ltd.
        </span>
      </span>
    </span>
  );
}
