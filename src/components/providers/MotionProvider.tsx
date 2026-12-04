'use client';

import { MotionConfig } from 'framer-motion';

/**
 * Respect the user's OS-level "reduce motion" preference for every
 * Framer Motion animation in the app.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
