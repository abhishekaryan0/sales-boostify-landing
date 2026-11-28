import React from "react";
import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const heightClass =
    size === "sm" ? "h-10" : size === "lg" ? "h-16" : "h-14";

  return (
    <span
      className={`inline-flex items-center select-none ${
        variant === "light"
          ? "bg-white rounded-xl px-3 py-1.5 shadow-xs"
          : ""
      }`}
    >
      <Image
        src="/salesboostify-logo.jpg"
        alt="SalesBoostify - Omnichannel Software"
        width={260}
        height={86}
        priority
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
