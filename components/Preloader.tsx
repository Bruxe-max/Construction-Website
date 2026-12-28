"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { isRevealed, reveal } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => reveal());

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (isRevealed()) {
          gsap.set(root.current, { display: "none" });
          return;
        }

        const html = document.documentElement;
        const unlock = () => {
          html.style.overflow = "";
        };
        html.style.overflow = "hidden";

        const progress = { value: 0 };

        // 0.85s count + 0.35s opening = 1.2s
        gsap
          .timeline({
            onComplete: () => {
              unlock();
              gsap.set(root.current, { display: "none" });
            },
          })
          .to(progress, {
            value: 100,
            duration: 0.85,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) {
                const n = Math.round(progress.value);
                counter.current.textContent = `${String(n).padStart(2, "0")}%`;
              }
            },
          })
          .fromTo("[data-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.85, ease: "power2.inOut" }, 0)
          .add(reveal)
          .to("[data-readout], [data-line]", { opacity: 0, duration: 0.1 })
          .to("[data-top]", { yPercent: -100, duration: 0.35, ease: "power3.inOut" }, "<")
          .to("[data-bottom]", { yPercent: 100, duration: 0.35, ease: "power3.inOut" }, "<");

        return unlock;
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-preloader
      data-lenis-prevent
      aria-hidden="true"
      className="fixed inset-0 z-50 motion-reduce:hidden"
    >
      <noscript>
        <style>{"[data-preloader]{display:none}"}</style>
      </noscript>
      <div data-top className="absolute inset-x-0 top-0 h-1/2 bg-concrete" />
      <div data-bottom className="absolute inset-x-0 bottom-0 h-1/2 bg-concrete" />
      <div data-line className="absolute inset-x-0 top-1/2 h-px origin-left scale-x-0 bg-accent" />
      <div data-readout className="shell absolute inset-x-0 top-1/2 flex items-end justify-between pt-4">
        <p className="type-spec text-muted">Vectra Infrastructures</p>
        <span ref={counter} className="type-spec text-bone">00%</span>
      </div>
    </div>
  );
}