"use client";

import * as m from "motion/react-m";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";

/** A menu link. A mark slides to it when its page is the current one. */
export function SidebarLink({
  href,
  children,
}: {
  href: Route;
  children: ReactNode;
}) {
  const isCurrent = usePathname() === href;
  const { setOpenMobile } = useSidebar();

  return (
    <>
      <SidebarMenuButton
        isActive={isCurrent}
        render={
          <Link
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            onNavigate={() => setOpenMobile(false)}
          />
        }
      >
        {children}
      </SidebarMenuButton>
      {isCurrent && (
        <m.span
          layoutId="current-page"
          aria-hidden
          className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-primary"
        />
      )}
    </>
  );
}
