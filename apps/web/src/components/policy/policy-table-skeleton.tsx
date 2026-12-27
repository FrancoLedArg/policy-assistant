import { Skeleton } from "@/components/ui/skeleton";

const ROWS = 10;

export function PolicyTableSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-3">
      <span className="sr-only">Cargando políticas…</span>
      {Array.from({ length: ROWS }, (_, row) => (
        <Skeleton key={row} className="h-9 w-full" />
      ))}
    </div>
  );
}
