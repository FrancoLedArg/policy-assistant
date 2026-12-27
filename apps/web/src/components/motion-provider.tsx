"use client";

import { domLayout, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Loads only the Motion features the app uses and sets its default timing. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domLayout} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
