import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { PolicySheetProvider } from "@/components/policy/policy-sheet-provider";
import { StoreSidebar } from "@/components/store/store-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { listPolicies } from "@/lib/list-policies";
import { cn } from "@/lib/utils";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Asistente de políticas | NovaMart",
  description: "Consultas sobre las políticas internas de tienda de NovaMart",
};

export const viewport: Viewport = { themeColor: "#081112" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={cn("dark font-sans", geist.variable)}>
      <body>
        <TooltipProvider>
          <MotionProvider>
            {/* Not awaited: the sheet reads the policies when it opens. */}
            <PolicySheetProvider policies={listPolicies()}>
              <SidebarProvider className="h-dvh min-h-0">
                <StoreSidebar />
                <SidebarInset className="min-h-0 min-w-0">
                  {children}
                </SidebarInset>
              </SidebarProvider>
            </PolicySheetProvider>
          </MotionProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
