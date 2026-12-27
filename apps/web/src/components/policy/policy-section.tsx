import * as m from "motion/react-m";
import { PolicyMarkdown } from "@/components/policy/policy-markdown";
import { focusSection } from "@/lib/focus-section";
import type { PolicySection as Section } from "@/lib/policy";
import { cn } from "@/lib/utils";

/** One section. The cited one is highlighted once the sheet has opened. */
export function PolicySection({
  section,
  isCited,
}: {
  section: Section;
  isCited: boolean;
}) {
  return (
    <section className={cn("relative flex flex-col gap-2", isCited && "p-4")}>
      {isCited && (
        <m.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-lg bg-source/10 inset-ring inset-ring-source/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        />
      )}
      <h3
        ref={isCited ? focusSection : undefined}
        tabIndex={isCited ? -1 : undefined}
        className="font-semibold outline-none"
      >
        {section.heading}
      </h3>
      <PolicyMarkdown>{section.text}</PolicyMarkdown>
    </section>
  );
}
