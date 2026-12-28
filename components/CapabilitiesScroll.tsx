"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const range = (count: number, start: number, step: number) =>
  Array.from({ length: count }, (_, i) => start + i * step);

const label = "fill-muted font-mono text-[9px] tracking-widest";

function Drawing({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" fill="none" role="img" aria-label={title} className="h-full w-full">
      {range(9, 0, 50).map((x) => (
        <path key={x} d={`M${x} 0V300`} className="stroke-blueprint/15" />
      ))}
      {range(7, 0, 50).map((y) => (
        <path key={y} d={`M0 ${y}H400`} className="stroke-blueprint/15" />
      ))}
      <g className="stroke-bone/60">{children}</g>
    </svg>
  );
}

function Tower() {
  return (
    <Drawing title="High-rise structural grid with twin-deck lift core">
      {range(7, 120, 27).map((x) => (
        <path key={x} d={`M${x} 34V240`} />
      ))}
      {range(14, 34, 15).map((y) => (
        <path key={y} d={`M120 ${y}H282`} />
      ))}
      <path d="M80 240V205h40M282 205h45v35M40 240H360M188 34V18h26v16" />
      <path d="M174 34h54v206h-54z" className="fill-steel stroke-accent" />
      {[90, 105, 165, 180].map((y) => (
        <path key={y} d={`M180 ${y}h18v13h-18zM204 ${y}h18v13h-18z`} className="stroke-accent" />
      ))}
      <path d="M120 258H282M120 252v12M282 252v12" className="stroke-blueprint" />
      <g stroke="none" className={label}>
        <text x="201" y="276" textAnchor="middle">45,000 SQ.FT. FLOOR PLATE</text>
        <text x="300" y="70">CURTAIN</text>
        <text x="300" y="82">WALL</text>
      </g>
    </Drawing>
  );
}

function Warehouse() {
  return (
    <Drawing title="Clear-span warehouse truss section">
      <path d="M50 240V110L200 70l150 40v130M50 120L200 95l150 25M50 110v10M350 110v10M200 70v25" />
      {range(5, 80, 30).map((x) => (
        <path key={x} d={`M${x} ${118 - (x - 50) / 6}V${110 - ((x - 50) * 4) / 15}l30 ${(x - 50) / -15 + 4}`} />
      ))}
      {range(5, 320, -30).map((x) => (
        <path key={x} d={`M${x} ${118 - (350 - x) / 6}V${110 - ((350 - x) * 4) / 15}l-30 ${(350 - x) / -15 + 4}`} />
      ))}
      {[75, 130, 235, 290].map((x) => (
        <path key={x} d={`M${x} 240v-80M${x + 35} 240v-80M${x} 165h35M${x} 190h35M${x} 215h35`} className="stroke-blueprint" />
      ))}
      <path d="M30 240H370M30 248H370" />
      {range(17, 35, 20).map((x) => (
        <path key={x} d={`M${x} 248l8-8`} />
      ))}
      <path d="M50 268H350M50 262v12M350 262v12M376 120v120M370 120h12M370 240h12" className="stroke-accent" />
      <g stroke="none" className={label}>
        <text x="200" y="284" textAnchor="middle">24 M CLEAR BAY</text>
        <text transform="translate(390 180) rotate(-90)" textAnchor="middle">14.5 M</text>
        <text x="50" y="60">PEB PORTAL FRAME</text>
      </g>
    </Drawing>
  );
}

function ServerHall() {
  return (
    <Drawing title="Data hall section with MEP corridor and isolated slab">
      <path d="M45 40h310v220H45zM57 52h286v196H57z" />
      <path d="M57 92H343M57 66H343M57 76H343" className="stroke-blueprint" />
      {range(14, 66, 20).map((x) => (
        <path key={x} d={`M${x} 66v10`} className="stroke-blueprint" />
      ))}
      {range(6, 76, 43).map((x) => (
        <g key={x}>
          <path d={`M${x} 120h30v90h-30zM${x + 15} 92v28`} />
          {range(7, 130, 11).map((y) => (
            <path key={y} d={`M${x + 4} ${y}h22`} />
          ))}
        </g>
      ))}
      <path d="M57 210H343M57 222H343" className="stroke-accent" />
      {range(9, 70, 32).map((x) => (
        <path key={x} d={`M${x} 222l5 4-10 5 10 5-10 5 5 4v3`} className="stroke-accent" />
      ))}
      <g stroke="none" className={label}>
        <text x="65" y="87">MEP CORRIDOR</text>
        <text x="45" y="30">BLAST-RATED SHELL</text>
        <text x="200" y="280" textAnchor="middle">VIBRATION-ISOLATED SLAB / 2N+1</text>
      </g>
    </Drawing>
  );
}

const VERTICALS = [
  {
    title: "Grade-A Commercial & IT Parks",
    summary:
      "High-rise corporate campuses, SEZ IT towers, and unitized curtain-wall facades engineered for institutional tenants.",
    specs: [["Floor Plate", "45,000 Sq. Ft."], ["Certification", "LEED Platinum"], ["Core", "High-Speed Twin-Deck"]],
    Visual: Tower,
  },
  {
    title: "Mega Logistics & Industrial Parks",
    summary:
      "Built-to-suit Grade-A warehousing, FM2 laser-screed super-flat flooring, and wide clear-span PEB structures.",
    specs: [["Floor Load", "8T / Sq. M."], ["Clear Height", "14.5 Meters"], ["Bay Span", "24m Clear"]],
    Visual: Warehouse,
  },
  {
    title: "Data Centers & Hyperscale Facilities",
    summary:
      "Tier-III/IV structural redundancy, high-density MEP corridors, vibration-isolated slabs, and blast-rated shells.",
    specs: [["Uptime Spec", "Tier-IV Ready"], ["Slab Load", "15 kN / Sq. M."], ["Redundancy", "2N+1 Infrastructure"]],
    Visual: ServerHall,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function CapabilitiesScroll() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
        () => {
          const section = root.current;
          if (!section) return;

          // Switches the stacked layout to the overlapping, pinned one.
          section.setAttribute("data-pinned", "");

          const copy = gsap.utils.toArray<HTMLElement>("[data-copy]");
          const visual = gsap.utils.toArray<HTMLElement>("[data-visual]");
          gsap.set(copy.slice(1), { opacity: 0, y: 32 });
          gsap.set(visual.slice(1), { opacity: 0, scale: 1.06 });

          let active = 0;
          const tl = gsap.timeline({
            defaults: { duration: 0.2, ease: "power2.inOut" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=250%",
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
            onUpdate() {
              const time = tl.time();
              const next = time >= 1.8 ? 2 : time >= 0.8 ? 1 : 0;
              if (next !== active && counter.current) {
                active = next;
                counter.current.textContent = pad(next + 1);
              }
            },
          });

          tl.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, duration: 2.6, ease: "none" }, 0);

          // Each handover: the old one leaves fully, then the next arrives.
          [0.6, 1.6].forEach((at, i) => {
            tl.to(copy[i], { opacity: 0, y: -32 }, at)
              .to(visual[i], { opacity: 0, scale: 0.94 }, at)
              .to([copy[i + 1], visual[i + 1]], { opacity: 1, y: 0, scale: 1 }, at + 0.2);
          });

          const frame = requestAnimationFrame(() => ScrollTrigger.refresh());

          return () => {
            cancelAnimationFrame(frame);
            section.removeAttribute("data-pinned");
            if (counter.current) counter.current.textContent = pad(1);
          };
        },
      );
    },
    { scope: root },
  );

  return (
    // The id sits outside the pinned element so the navbar link always lands at the start.
    <div id="capabilities">
      <section ref={root} aria-labelledby="capabilities-title" className="group/cap border-t bg-concrete">
        <div className="shell flex flex-col py-24 group-data-pinned/cap:h-svh group-data-pinned/cap:pt-24 group-data-pinned/cap:pb-8">
          <header className="flex items-end justify-between border-b pb-5">
            <h2 id="capabilities-title" className="type-display text-4xl uppercase lg:text-5xl">
              Capabilities
            </h2>
            <p className="type-spec hidden text-muted group-data-pinned/cap:block">
              <span ref={counter} className="text-accent">01</span> / {pad(VERTICALS.length)}
            </p>
          </header>

          <div className="grid gap-20 pt-10 group-data-pinned/cap:min-h-0 group-data-pinned/cap:flex-1 group-data-pinned/cap:grid-rows-1 group-data-pinned/cap:pt-6">
            {VERTICALS.map(({ title, summary, specs, Visual }, index) => (
              <article
                key={title}
                className="grid gap-8 group-data-pinned/cap:min-h-0 group-data-pinned/cap:[grid-area:1/1] lg:grid-cols-12"
              >
                <div data-copy className="self-center lg:col-span-5">
                  <p className="type-spec text-accent">{pad(index + 1)} {"//"}</p>
                  <h3 className="type-display mt-3 text-4xl xl:text-5xl">{title}</h3>
                  <p className="mt-5 max-w-md leading-relaxed text-muted">{summary}</p>
                  <dl className="mt-8 border-t">
                    {specs.map(([name, value]) => (
                      <div key={name} className="type-spec flex justify-between gap-4 border-b py-3">
                        <dt className="text-muted">{name}</dt>
                        <dd className="text-right text-bone">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div data-visual className="relative aspect-4/3 border bg-steel p-4 group-data-pinned/cap:aspect-auto group-data-pinned/cap:min-h-0 lg:col-span-7">
                  {["-top-2 -left-2", "-top-2 -right-2", "-bottom-2 -left-2", "-bottom-2 -right-2"].map((corner) => (
                    <span key={corner} aria-hidden="true" className={`absolute size-4 ${corner}`}>
                      <span className="absolute inset-x-0 top-1/2 h-px bg-accent" />
                      <span className="absolute inset-y-0 left-1/2 w-px bg-accent" />
                    </span>
                  ))}
                  <div className="absolute inset-4">
                    <Visual />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div aria-hidden="true" className="mt-6 hidden h-0.5 bg-hairline group-data-pinned/cap:block">
            <div data-progress className="h-full origin-left bg-accent" />
          </div>
        </div>
      </section>
    </div>
  );
}