import {
  BookOpen,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  Library,
  Megaphone,
  SettingsIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "../components/ui/sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Separator,
} from "@radix-ui/react-select";
import { useState } from "react";

const navItem = [
  { title: "Dashboard", button: <Home />, url: "/dashboard" },
  {
    title: "Create Event",
    button: <BookOpen />,
    url: "/dashboard/create-event",
  },
  {
    title: "Event Management",
    button: <FileText />,
    url: "/dashboard/eventmanagement",
  },
];

export function AppSidebar() {
  const [isActive, setIsActive] = useState("Dashboard");
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex gap-3 py-3 justify-center items-center">
          <GraduationCap />
          Organiser
        </div>
        <Separator />
        {/* <SearchForm /> */}
      </SidebarHeader>
      <SidebarContent className="p-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-3">
              {navItem.map((el) => (
                <SidebarMenuItem key={el.title}>
                  <a href={el.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={el.title === isActive}
                      onClick={() => setIsActive(el.title)}
                    >
                      <span>
                        {el.button}
                        {el.title}
                      </span>
                    </SidebarMenuButton>
                  </a>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
