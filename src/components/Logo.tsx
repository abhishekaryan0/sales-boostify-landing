import React from "react";
import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const heightClass =
    size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";

  return (
    <span
      className={`inline-flex items-center select-none ${
        variant === "light"
          ? "bg-white rounded-xl px-2.5 py-1 shadow-xs"
          : ""
      }`}
    >
      <Image
        src="/salesboostify-logo.jpg"
        alt="SalesBoostify - Omnichannel Software"
        width={180}
        height={60}
        priority
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
