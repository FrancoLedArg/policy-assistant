import { createContext } from "react";
import type { PolicyTarget } from "@/lib/policy";

/** The function that opens a policy. Read it with `useOpenPolicy`. */
export const PolicySheetContext = createContext<
  ((target: PolicyTarget) => void) | null
>(null);
