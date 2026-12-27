import { use } from "react";
import { PolicySection } from "@/components/policy/policy-section";
import { formatDate } from "@/lib/format-date";
import type { Policy, PolicyTarget } from "@/lib/policy";

/** The whole policy. It can be scrolled with the keyboard. */
export function PolicyDocument({
  policies,
  target,
}: {
  policies: Promise<Policy[]>;
  target: PolicyTarget;
}) {
  const policy = use(policies).find(({ docId }) => docId === target.docId);
  if (!policy) {
    return <p className="p-4 text-sm">Esta política ya no está cargada.</p>;
  }

  return (
    <div
      ref={(element) => {
        if (!target.heading) element?.focus();
      }}
      role="region"
      aria-label={policy.title}
      tabIndex={0}
      className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pb-6 text-sm outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">{policy.title}</h2>
        <p className="text-muted-foreground">
          Versión {policy.version}, vigente desde el{" "}
          {formatDate(policy.effectiveDate)}
        </p>
      </header>
      {policy.sections.map((section) => (
        <PolicySection
          key={section.heading}
          section={section}
          isCited={section.heading === target.heading}
        />
      ))}
    </div>
  );
}
