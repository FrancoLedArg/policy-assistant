"use client";

import { Button } from "@/components/ui/button";
import { useOpenPolicy } from "@/hooks/use-open-policy";

export function OpenPolicyButton({
  docId,
  title,
}: {
  docId: string;
  title: string;
}) {
  const openPolicy = useOpenPolicy();

  return (
    <Button
      variant="link"
      className="h-auto px-0 text-left whitespace-normal"
      onClick={() => openPolicy({ docId })}
    >
      {title}
    </Button>
  );
}
