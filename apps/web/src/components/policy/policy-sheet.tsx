import { Suspense, type RefObject } from "react";
import { PolicyDocument } from "@/components/policy/policy-document";
import { PolicyErrorBoundary } from "@/components/policy/policy-error-boundary";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import type { Policy, PolicyTarget } from "@/lib/policy";

/** The side sheet: its frame, and what it shows while the policy loads. */
export function PolicySheet({
  policies,
  target,
  isOpen,
  opener,
  onOpenChange,
}: {
  policies: Promise<Policy[]>;
  target: PolicyTarget;
  isOpen: boolean;
  /** Gets the focus back when the sheet closes. */
  opener: RefObject<HTMLElement | null>;
  onOpenChange: (isOpen: boolean) => void;
}) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      {/* The document takes the focus itself, to start at the cited section. */}
      <SheetContent
        initialFocus={false}
        finalFocus={opener}
        className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl"
      >
        <SheetHeader className="pr-12">
          <SheetTitle>{target.docId}</SheetTitle>
          <SheetDescription>
            {target.heading
              ? `Sección citada: ${target.heading}`
              : "Texto completo de la política"}
          </SheetDescription>
        </SheetHeader>
        <PolicyErrorBoundary>
          <Suspense fallback={<Skeleton className="m-4 h-64" />}>
            <PolicyDocument policies={policies} target={target} />
          </Suspense>
        </PolicyErrorBoundary>
      </SheetContent>
    </Sheet>
  );
}
