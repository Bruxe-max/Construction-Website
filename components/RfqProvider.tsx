"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import RfqDrawer from "@/components/RfqDrawer";

const RfqContext = createContext<(() => void) | null>(null);

export default function RfqProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openDrawer = useCallback(() => setOpen(true), []);
  const closeDrawer = useCallback(() => setOpen(false), []);

  return (
    <RfqContext.Provider value={openDrawer}>
      {children}
      <RfqDrawer open={open} onClose={closeDrawer} />
    </RfqContext.Provider>
  );
}

interface TenderButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function TenderButton({ children, className = "", onClick }: TenderButtonProps) {
  const openDrawer = useContext(RfqContext);
  if (!openDrawer) throw new Error("TenderButton must be inside RfqProvider");

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        openDrawer();
      }}
      className={`cursor-pointer rounded-sm bg-accent font-semibold text-concrete transition-colors hover:bg-bone ${className}`}
    >
      {children}
    </button>
  );
}