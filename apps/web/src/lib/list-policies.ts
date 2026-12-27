import * as z from "zod";
import { env } from "@/env";
import { policySchema, type Policy } from "@/lib/policy";

/** Reads the current policies. Server only: the browser can't see `API_URL`. */
export async function listPolicies(): Promise<Policy[]> {
  const response = await fetch(`${env.API_URL}/policies`);
  if (!response.ok) {
    throw new Error(`Policies request failed with status ${response.status}`);
  }
  return z.array(policySchema).parse(await response.json());
}
