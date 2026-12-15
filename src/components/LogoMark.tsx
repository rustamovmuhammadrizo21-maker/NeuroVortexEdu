"use client";

import "./nv-logo-element";

/**
 * NeuroVortex belgisi v3: neyron tugunlaridan tuzilgan jonli girdob (<nv-logo> web component).
 * O'lchami className orqali beriladi (masalan "h-9 w-9").
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return <nv-logo className={`block shrink-0 ${className}`} aria-hidden="true" />;
}
