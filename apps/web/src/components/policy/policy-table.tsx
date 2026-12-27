import { PolicyRow } from "@/components/policy/policy-row";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listPolicies } from "@/lib/list-policies";

/** The current policies. On a phone, only the code and the title have a column. */
export async function PolicyTable() {
  const policies = await listPolicies();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Código</TableHead>
          <TableHead>Título</TableHead>
          <TableHead className="hidden md:table-cell">Versión</TableHead>
          <TableHead className="hidden md:table-cell">Vigente desde</TableHead>
          <TableHead className="hidden lg:table-cell">Responsable</TableHead>
          <TableHead className="hidden text-right lg:table-cell">
            Secciones
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {policies.map((policy) => (
          <PolicyRow key={policy.docId} policy={policy} />
        ))}
      </TableBody>
    </Table>
  );
}
