import { TenderButton } from "@/components/RfqProvider";

const PROJECTS = [
  { size: "1.4M", name: "Grade-A Logistics Hub", place: "Sriperumbudur" },
  { size: "850K", name: "LEED Platinum IT Campus", place: "OMR, Chennai" },
];

const COMPLIANCE = ["ISO 45001 Certified", "IGBC / LEED Platinum Partner", "0.00 Lost-Time Injury Frequency"];

export default function Footer() {
  return (
    <footer className="border-t">
      <section id="projects" aria-labelledby="projects-title" className="shell py-24">
        <h2 id="projects-title" className="type-display text-4xl uppercase lg:text-5xl">Flagship Projects</h2>
        <ul className="mt-10 grid border-t border-l md:grid-cols-2">
          {PROJECTS.map((project) => (
            <li key={project.name} className="border-r border-b bg-steel p-8">
              <p className="type-display text-6xl text-accent">{project.size}</p>
              <p className="type-spec mt-2 text-muted">Sq. Ft.</p>
              <h3 className="mt-8 text-xl font-semibold">{project.name}</h3>
              <p className="type-spec mt-2 text-muted">{project.place}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="safety" aria-labelledby="safety-title" className="border-y bg-steel py-20">
        <div className="shell">
          <h2 id="safety-title" className="type-display text-3xl uppercase">Safety &amp; Scale</h2>
          <ul className="mt-8 grid gap-px bg-hairline md:grid-cols-3">
            {COMPLIANCE.map((item) => (
              <li key={item} className="type-spec bg-steel py-5 md:px-5">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="shell bg-grid-12 py-24">
        <p className="type-display text-[length:clamp(2.75rem,9vw,8rem)] uppercase">Ready to break ground?</p>
        <TenderButton className="mt-10 px-6 py-4">Initiate Tender / RFQ</TenderButton>
        <div className="type-spec mt-20 flex flex-col gap-3 border-t pt-6 text-muted md:flex-row md:justify-between">
          <p>© 2026 Vectra Infrastructures</p>
          <p>Engineering Commercial Landmarks at Scale</p>
          <p>13.0827° N, 80.2707° E</p>
        </div>
      </div>
    </footer>
  );
}