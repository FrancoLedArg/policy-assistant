"use client";

import { catchError } from "next/error";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

/** Shows a message and a retry button when the policies can't be loaded. */
export const PolicyErrorBoundary = catchError(function PolicyError(
  _props,
  { retry },
) {
  return (
    <div className="flex flex-col items-start gap-2">
      <Alert variant="destructive">
        <AlertDescription>No pudimos cargar las políticas.</AlertDescription>
      </Alert>
      <Button variant="outline" size="sm" onClick={() => retry()}>
        Reintentar
      </Button>
    </div>
  );
});
