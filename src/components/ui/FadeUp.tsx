"use client";

import { useScrollAnimation } from "@/lib/useScrollAnimation";
import { ReactNode, CSSProperties, RefObject } from "react";

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

export default function FadeUp({
  children,
  delay = 0,
  className = "",
  style,
}: FadeUpProps) {
  const { ref, visible } = useScrollAnimation();

  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
