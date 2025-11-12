import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Code, 
  Link as LinkIcon, 
  CreditCard, 
  Lightbulb, 
  Share2, 
  Star, 
  HelpCircle 
} from "lucide-react";
import { Link, useLocation } from "wouter";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { id: "ad-units", label: "Ad Units", icon: Code, path: "/ad-units" },
  { id: "websites", label: "Websites & Direct Link", icon: LinkIcon, path: "/websites" },
  { id: "payments", label: "Payments", icon: CreditCard, path: "/payments" },
  { id: "insights", label: "Insights", icon: Lightbulb, path: "/insights" },
  { id: "referral", label: "Referral Program", icon: Share2, path: "/referral" },
  { id: "priority", label: "Priority Program", icon: Star, path: "/priority" },
  { id: "help", label: "Help Center", icon: HelpCircle, path: "/help" },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path;
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton asChild isActive={isActive} data-testid={`nav-${item.id}`}>
                      <Link href={item.path}>
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
