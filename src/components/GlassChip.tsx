"use client";

import type { ComponentProps } from "react";
import { GlassButton } from "@zakisheriff/liquid-glass";

/** A small Liquid Glass button that fills with the accent colour while selected. */
export default function GlassChip({ selected, tint = "var(--accent)", className = "", ...rest }: ComponentProps<typeof GlassButton> & { selected: boolean }) {
  return <GlassButton size="sm" variant={selected ? "filled" : "glass"} tint={selected ? tint : undefined} className={`glass-chip ${className}`} {...rest} />;
}
