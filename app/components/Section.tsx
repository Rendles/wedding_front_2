import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  tight?: boolean;
};

export function Section({ id, children, className = "", tight = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full ${tight ? "py-16 sm:py-20" : "py-24 sm:py-32"} ${className}`}
    >
      <div className="mx-auto w-full max-w-xl px-6 sm:px-8">{children}</div>
    </section>
  );
}
