"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Users who prefer reduced motion keep native scrolling.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.1, anchors: true });
      const unsubscribe = lenis.on("scroll", ScrollTrigger.update);

      // GSAP ticks in seconds, Lenis expects milliseconds.
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33); // GSAP defaults
        unsubscribe();
        lenis.destroy();
      };
    });

    // Web fonts change text height, so re-measure triggers once they load.
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  return <>{children}</>;
}