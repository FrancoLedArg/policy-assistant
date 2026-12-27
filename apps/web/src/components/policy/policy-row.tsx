import { OpenPolicyButton } from "@/components/policy/open-policy-button";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format-date";
import type { Policy } from "@/lib/policy";

export function PolicyRow({ policy }: { policy: Policy }) {
  const effectiveDate = formatDate(policy.effectiveDate);

  return (
    <TableRow>
      <TableCell className="align-top md:align-middle">
        <Badge variant="secondary">{policy.docId}</Badge>
      </TableCell>
      <TableCell className="whitespace-normal">
        <OpenPolicyButton docId={policy.docId} title={policy.title} />
        <p className="text-xs text-muted-foreground md:hidden">
          Versión {policy.version}, desde el {effectiveDate}
        </p>
      </TableCell>
      <TableCell className="hidden tabular-nums md:table-cell">
        {policy.version}
      </TableCell>
      <TableCell className="hidden md:table-cell">{effectiveDate}</TableCell>
      <TableCell className="hidden lg:table-cell">{policy.owner}</TableCell>
      <TableCell className="hidden text-right tabular-nums lg:table-cell">
        {policy.sections.length}
      </TableCell>
    </TableRow>
  );
}
