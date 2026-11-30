"use client";

import { m } from "framer-motion";
import { sectionReveal, viewportOnce } from "@/lib/motion";

export function SectionMotion({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <m.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={sectionReveal}
    >
      {children}
    </m.section>
  );
}
