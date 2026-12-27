"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { PolicySheet } from "@/components/policy/policy-sheet";
import { PolicySheetContext } from "@/components/policy/policy-sheet-context";
import type { Policy, PolicyTarget } from "@/lib/policy";

/** Lets any citation or table row open a policy in the same side sheet. */
export function PolicySheetProvider({
  policies,
  children,
}: {
  policies: Promise<Policy[]>;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  // Kept after closing, so the sheet doesn't empty while it slides out.
  const [target, setTarget] = useState<PolicyTarget>();

  const opener = useRef<HTMLElement>(null);

  const openPolicy = useCallback((next: PolicyTarget) => {
    opener.current = document.activeElement as HTMLElement | null;
    setTarget(next);
    setIsOpen(true);
  }, []);

  return (
    <PolicySheetContext value={openPolicy}>
      {children}
      {target && (
        <PolicySheet
          policies={policies}
          target={target}
          isOpen={isOpen}
          opener={opener}
          onOpenChange={setIsOpen}
        />
      )}
    </PolicySheetContext>
  );
}
