"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TenderButton } from "@/components/RfqProvider";
import { onReveal } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

const HEADLINE = ["We build the", "backbone of", "modern commerce."];

const STATS = [
  { value: "14.5M+", label: "Sq. Ft. Delivered" },
  { value: "99.4%", label: "On-Schedule Handover" },
  { value: "Zero-LTI", label: "Safety Record" },
];

const FLOORS = Array.from({ length: 14 }, (_, i) => 640 - i * 38);
const COLUMNS = [250, 310, 370, 430, 490];

function Blueprint() {
  return (
    <svg
      viewBox="0 0 600 700"
      preserveAspectRatio="xMaxYMax slice"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Far layer: skyline and survey grid */}
      <g data-depth="10" className="stroke-blueprint" opacity="0.35">
        <path d="M0 640V470h70v-60h60v230M140 640V350h80v290M510 640V300h50v-50h40v390" />
        {[100, 200, 300, 400, 500].map((n) => (
          <path key={n} d={`M${n} 0V700M0 ${n}H600`} strokeDasharray="2 8" />
        ))}
      </g>
      {/* Near layer: structural frame and tower crane */}
      <g data-depth="24" className="stroke-bone" strokeOpacity="0.55">
        {COLUMNS.map((x) => (
          <path key={x} d={`M${x} 660V146`} />
        ))}
        {FLOORS.map((y) => (
          <path key={y} d={`M250 ${y}H490`} />
        ))}
        {FLOORS.slice(1).map((y, i) => (
          <path key={y} d={i % 2 ? `M310 ${y}l60 38` : `M370 ${y}l-60 38`} />
        ))}
        <path d="M520 660V70M540 660V70M520 110l20 40-20 40 20 40-20 40 20 40-20 40 20 40-20 40 20 40-20 40 20 40-20 40" />
        <path d="M180 90H585M180 90l350-50 55 50M300 90v70" className="stroke-accent" strokeOpacity="1" />
        <path d="M270 160h60v14h-60z" className="stroke-accent" />
        <path d="M0 660H600" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap
          .timeline({ paused: true })
          .from("[data-line]", { yPercent: 115, duration: 0.9, stagger: 0.1, ease: "power4.out" })
          .from("[data-fade]", { opacity: 0, y: 16, duration: 0.6, stagger: 0.08 }, "-=0.55");

        return onReveal(() => intro.play());
      });

      mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const section = root.current;
        if (!section) return;

        const layers = gsap.utils.toArray<SVGGElement>("[data-depth]").map((layer) => ({
          depth: Number(layer.dataset.depth),
          x: gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" }),
          y: gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" }),
        }));

        const move = (event: PointerEvent) => {
          const dx = event.clientX / window.innerWidth - 0.5;
          const dy = event.clientY / window.innerHeight - 0.5;
          layers.forEach(({ depth, x, y }) => {
            x(-dx * depth);
            y(-dy * depth);
          });
        };

        section.addEventListener("pointermove", move);
        return () => section.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-18">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-3/5">
        <Blueprint />
        <div className="absolute inset-0 bg-linear-to-r from-concrete via-concrete/70 to-concrete/10" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-concrete to-transparent" />
      </div>

      <div className="shell bg-grid-12 flex flex-1 flex-col justify-center gap-10 py-10">
        <h1 className="type-display text-[length:min(8vw,13svh,7.5rem)] uppercase">
          {HEADLINE.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span data-line className="block">{line} </span>
            </span>
          ))}
        </h1>

        <div data-fade className="ml-auto max-w-md text-right">
          <p className="text-base leading-relaxed text-bone">
            Engineering Commercial Landmarks at Scale. Vectra delivers commercial and industrial
            structures for developers, operators and institutions.
          </p>
          <p className="type-spec mt-4 border-t pt-3 text-muted">
            <span className="mr-2 inline-block size-1.5 bg-accent align-middle motion-safe:animate-pulse" />
            13.0827° N, 80.2707° E {"//"} Grade-A Commercial &amp; Industrial
          </p>
          <TenderButton className="mt-5 px-5 py-3 text-sm">Request Tender / RFQ</TenderButton>
        </div>
      </div>

      <div className="border-t bg-concrete/80">
        <dl className="shell grid grid-cols-3 divide-x">
          {STATS.map((stat) => (
            <div key={stat.label} data-fade className="flex flex-col-reverse justify-end px-3 py-5 first:pl-0 last:pr-0 lg:px-8">
              <dt className="mt-2 text-xs text-muted lg:text-sm">{stat.label}</dt>
              <dd className="type-display text-[length:clamp(1.35rem,4vw,3rem)]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}