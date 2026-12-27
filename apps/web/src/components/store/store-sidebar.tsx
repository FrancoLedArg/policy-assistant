import {
  BookOpenIcon,
  MessageCircleQuestionIcon,
  PackageIcon,
  ReceiptTextIcon,
  WarehouseIcon,
} from "lucide-react";
import { Suspense } from "react";
import { PolicyCount } from "@/components/policy/policy-count";
import { SilentErrorBoundary } from "@/components/silent-error-boundary";
import { SidebarLink } from "@/components/store/sidebar-link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Store modules that are only decoration: they give the assistant a real setting.
const DECORATIVE_MODULES = [
  { name: "Pedidos", Icon: PackageIcon },
  { name: "Stock", Icon: WarehouseIcon },
  { name: "Ventas", Icon: ReceiptTextIcon },
];

/** The store panel's menu. Only the assistant's pages work. */
export function StoreSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="px-4 pt-4">
        <span className="text-lg font-bold tracking-tight text-primary">
          NovaMart
        </span>
        <span className="text-xs text-muted-foreground">
          Tienda 014, Austin
        </span>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Asistente">
          <SidebarGroup>
            <SidebarGroupLabel>Asistente</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarLink href="/">
                    <MessageCircleQuestionIcon />
                    <span>Consultas</span>
                  </SidebarLink>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarLink href="/policies">
                    <BookOpenIcon />
                    <span>Políticas</span>
                  </SidebarLink>
                  <SidebarMenuBadge>
                    <SilentErrorBoundary>
                      <Suspense>
                        <PolicyCount />
                      </Suspense>
                    </SilentErrorBoundary>
                  </SidebarMenuBadge>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </nav>
        <SidebarGroup>
          <SidebarGroupLabel>Tienda</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {DECORATIVE_MODULES.map(({ name, Icon }) => (
                <SidebarMenuItem key={name}>
                  <SidebarMenuButton disabled>
                    <Icon />
                    <span>{name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="flex-row items-center p-4">
        <Avatar>
          <AvatarFallback>DR</AvatarFallback>
        </Avatar>
        <span className="text-sm">Dana R.</span>
      </SidebarFooter>
    </Sidebar>
  );
}
