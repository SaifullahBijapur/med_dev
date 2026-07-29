import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  Award,
  BedDouble,
  AlertCircle,
  BarChart3,
  Building2,
  Globe,
  BrainCircuit,
  LogOut,
  Activity,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const hospitalNav = [
  { title: "Dashboard",     url: "/dashboard",     icon: LayoutDashboard },
  { title: "Patients",      url: "/patients",      icon: Users },
  { title: "Emergency",     url: "/emergency",     icon: AlertCircle },
  { title: "Doctors",       url: "/doctors",       icon: Award },
  { title: "Appointments",  url: "/appointments",  icon: Calendar },
  { title: "Bed Management",url: "/bedmanagement", icon: BedDouble },
  { title: "Analytics",     url: "/analytics",     icon: BarChart3 },
  { title: "Reports",       url: "/reports",       icon: FileText },
  { title: "AI Assistant",  url: "/assistant",     icon: BrainCircuit },
  { title: "Settings",      url: "/settings",      icon: Settings },
] as const;

const superNav = [
  { title: "Overview",         url: "/superadmin/dashboard", icon: LayoutDashboard },
  { title: "Hospitals",        url: "/superadmin/hospitals", icon: Building2 },
  { title: "Global Analytics", url: "/superadmin/analytics", icon: Globe },
] as const;

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string) => pathname === url;

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="px-3 py-4">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg shadow-primary/30">
            <Activity className="h-4.5 w-4.5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <div className="text-sm font-semibold tracking-tight text-sidebar-foreground">
              MedAI<span className="text-primary">.</span>
            </div>
            <div className="text-[10.5px] label-micro">Ops · Central</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="label-micro">Hospital</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {hospitalNav.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className="data-[active=true]:bg-sidebar-accent data-[active=true]:text-primary data-[active=true]:border-l-2 data-[active=true]:border-primary rounded-md"
                  >
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="label-micro">Super Admin</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {superNav.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className="data-[active=true]:bg-sidebar-accent data-[active=true]:text-primary data-[active=true]:border-l-2 data-[active=true]:border-primary rounded-md"
                  >
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-3 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/80 to-primary-glow/80 flex items-center justify-center text-[11px] font-semibold text-primary-foreground">
              AD
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium truncate">Dr. Admin</div>
              <div className="text-[10px] text-muted-foreground truncate">Hospital Admin</div>
            </div>
            <Link to="/login" className="text-muted-foreground hover:text-foreground">
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
