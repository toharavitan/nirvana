"use client";

import { useRef, type ReactNode } from "react";

import { imageZoom, useGSAPAnimation } from "@leadstrikes/motion-engine";

/**
 * A slow push-in on a photograph as it passes through the viewport — the
 * same scroll-linked zoom the home page's aerial used, so a still image reads
 * like a camera that's still moving. Wrap the image's frame; the frame should
 * clip (overflow-hidden) so the zoom stays inside it. Reduced motion is
 * handled by the engine.
 */
export function KenBurns({
  children,
  className = "",
  from = 1.05,
  to = 1.22,
}: {
  children: ReactNode;
  className?: string;
  from?: number;
  to?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAPAnimation(() => {
    imageZoom(ref.current, { from, to });
  }, { scope: ref });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
