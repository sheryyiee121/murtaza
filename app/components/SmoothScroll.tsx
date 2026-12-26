"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    const updateScroll = () => {
      if (motionPreference.matches) {
        lenis?.destroy();
        lenis = undefined;
      } else if (!lenis) {
        lenis = new Lenis({ autoRaf: true, anchors: true });
      }
    };

    updateScroll();
    motionPreference.addEventListener("change", updateScroll);

    return () => {
      motionPreference.removeEventListener("change", updateScroll);
      lenis?.destroy();
    };
  }, []);

  return null;
}
