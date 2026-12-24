"use client";

import { createContext, use } from "react";
import type { StyleId } from "@/lib/styles";

type Frame = {
  // The address the canvas knows the frame by.
  item: string;
  style: StyleId;
  // It is the one that was opened, so what is in it can be picked.
  current: boolean;
  // Without the states, for when many frames are looked at together.
  compact?: boolean;
};

export const FrameContext = createContext<Frame | null>(null);

export function useFrame() {
  const frame = use(FrameContext);
  if (!frame) throw new Error("useFrame must be used inside a frame");
  return frame;
}
