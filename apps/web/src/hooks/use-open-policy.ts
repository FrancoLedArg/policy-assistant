import { use } from "react";
import { PolicySheetContext } from "@/components/policy/policy-sheet-context";

/** Returns the function that opens a policy in the side sheet. */
export function useOpenPolicy() {
  const openPolicy = use(PolicySheetContext);
  if (!openPolicy) {
    throw new Error("useOpenPolicy must be used inside PolicySheetProvider");
  }
  return openPolicy;
}
