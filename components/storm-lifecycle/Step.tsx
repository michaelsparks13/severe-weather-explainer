"use client";

import { ReactNode, useEffect, useRef } from "react";

type StepProps = {
  id: string;
  readout?: ReactNode;
  onEnter?: () => void;
  children: ReactNode;
};

export function Step({ id, children, onEnter }: StepProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!onEnter || !ref.current) return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) onEnter();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onEnter]);

  return (
    <div ref={ref} data-step={id}>
      {children}
    </div>
  );
}
