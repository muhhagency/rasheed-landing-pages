"use client";

import { useEffect, useRef } from "react";

// Background video. Phones and tablets get a lighter crop of the same footage
// around the hand, phone and device. It ships with preload="none" and no
// autoplay attribute, so reduced-motion visitors never download it. No poster:
// the still behind it (HubMedia) covers loading and blocked autoplay.
// HubPauseButton finds it by id and sets data-user-paused when paused by hand.
const PLAY_QUERY = "(prefers-reduced-motion: no-preference)";

export function HubVideo({ src, mobileSrc }: { src: string; mobileSrc: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia(PLAY_QUERY);
    const sync = () => {
      if (mq.matches && v.dataset.userPaused !== "true") {
        v.play().catch(() => {});
      } else if (!mq.matches) {
        v.pause();
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      id="hub-video"
      className="hub-media__video"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      <source media="(max-width: 900px)" src={mobileSrc} type="video/mp4" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
