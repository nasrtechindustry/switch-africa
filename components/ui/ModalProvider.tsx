"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DetailContent, ModalId } from "@/lib/types";

type ModalContextValue = {
  active: ModalId;
  detail: DetailContent | null;
  open: (id: Exclude<ModalId, null>, detail?: DetailContent) => void;
  close: () => void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ModalId>(null);
  const [detail, setDetail] = useState<DetailContent | null>(null);

  const open = useCallback(
    (id: Exclude<ModalId, null>, nextDetail?: DetailContent) => {
      setDetail(nextDetail ?? null);
      setActive(id);
    },
    [],
  );

  const close = useCallback(() => {
    setActive(null);
    setDetail(null);
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close]);

  const value = useMemo(
    () => ({ active, detail, open, close }),
    [active, detail, open, close],
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}
