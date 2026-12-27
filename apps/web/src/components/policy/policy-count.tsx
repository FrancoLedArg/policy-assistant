import { listPolicies } from "@/lib/list-policies";

export async function PolicyCount() {
  const policies = await listPolicies();
  return policies.length;
}
