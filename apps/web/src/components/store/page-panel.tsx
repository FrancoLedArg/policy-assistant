import type { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

/** The frame of a page: its title bar and its content, which fades in. */
export function PagePanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger />
        <h1 className="font-semibold">{title}</h1>
      </header>
      <div className="flex min-h-0 flex-1 animate-in flex-col duration-200 fade-in slide-in-from-bottom-2">
        {children}
      </div>
    </>
  );
}
