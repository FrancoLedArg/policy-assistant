import type { Metadata } from "next";
import { Suspense } from "react";
import { PolicyErrorBoundary } from "@/components/policy/policy-error-boundary";
import { PolicyTable } from "@/components/policy/policy-table";
import { PolicyTableSkeleton } from "@/components/policy/policy-table-skeleton";
import { PagePanel } from "@/components/store/page-panel";

export const metadata: Metadata = { title: "Políticas | NovaMart" };

export default function PoliciesPage() {
  return (
    <PagePanel title="Políticas">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 md:p-6">
        <p className="text-sm text-muted-foreground">
          El asistente responde solo con estas políticas vigentes.
        </p>
        <PolicyErrorBoundary>
          <Suspense fallback={<PolicyTableSkeleton />}>
            <PolicyTable />
          </Suspense>
        </PolicyErrorBoundary>
      </div>
    </PagePanel>
  );
}
