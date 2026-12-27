import * as z from "zod";

const policySectionSchema = z.object({ heading: z.string(), text: z.string() });

/** A policy as `GET /policies` returns it. */
export const policySchema = z
  .object({
    doc_id: z.string(),
    title: z.string(),
    version: z.string(),
    effective_date: z.iso.date(),
    owner: z.string(),
    sections: z.array(policySectionSchema),
  })
  .transform(({ doc_id, effective_date, ...policy }) => ({
    ...policy,
    docId: doc_id,
    effectiveDate: effective_date,
  }));

export type Policy = z.infer<typeof policySchema>;
export type PolicySection = z.infer<typeof policySectionSchema>;

/** What to open: a policy and, when it comes from a citation, its section. */
export type PolicyTarget = { docId: string; heading?: string };
