'use client';

import { ReactLenis } from 'lenis/react';
import type { LenisOptions } from 'lenis';

const options: LenisOptions = {
  lerp: 0.1,
  wheelMultiplier: 0.9,
  smoothWheel: true,
  syncTouch: false,
  smoothKeyboard: true,
  anchors: true,
  autoRaf: true,
  orientation: 'vertical',
  gestureOrientation: 'vertical',
};

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
}
