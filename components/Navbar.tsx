"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { TenderButton } from "@/components/RfqProvider";

const LINKS = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Flagship Projects", href: "#projects" },
  { label: "Safety & Scale", href: "#safety" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b bg-concrete/75 backdrop-blur-md">
      <nav aria-label="Primary" className="shell flex h-18 items-center justify-between gap-4">
        <a href="#top" onClick={close} className="flex items-center gap-3">
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
            <path d="M2 4h8l6 15 6-15h8L19 28h-6Z" className="fill-bone" />
            <path d="M12 4h8l-4 9Z" className="fill-accent" />
          </svg>
          <span className="type-display text-lg">VECTRA</span>
          <span className="sr-only">Infrastructures, home</span>
        </a>

        <ul className="hidden items-center gap-10 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-muted transition-colors hover:text-bone">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <TenderButton onClick={close} className="px-4 py-2.5 text-sm">
            <span className="sm:hidden">RFQ</span>
            <span className="hidden sm:inline">Request Tender / RFQ</span>
          </TenderButton>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="p-2 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <ul id="mobile-menu" hidden={!open} className="shell border-t py-2 lg:hidden">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={close} className="block py-3">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}