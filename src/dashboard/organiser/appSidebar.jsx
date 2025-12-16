import {
  CalendarDays,
  CalendarPlus,
  LayoutDashboard,
  UserCog,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "../../components/ui/sidebar";
import { Separator } from "@radix-ui/react-select";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const navItem = [
  {
    title: "Dashboard",
    icon: <LayoutDashboard />,
    url: "/dashboard/organiser/",
  },
  {
    title: "Create Event",
    icon: <CalendarPlus />,
    url: "/dashboard/organiser/create-event",
  },
  {
    title: "Event Management",
    icon: <CalendarDays />,
    url: "/dashboard/organiser/eventmanagement",
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex gap-3 py-3 justify-center items-center">
          <UserCog />
          Organiser
        </div>
        <Separator />
        {/* <SearchForm /> */}
      </SidebarHeader>
      <SidebarContent className="p-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-3">
              {navItem.map((el) => {
                const isActive =
                  location.pathname === el.url ||
                  location.pathname.startsWith(el.url + "/");

                return (
                  <SidebarMenuItem key={el.title}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <NavLink to={el.url} className="flex items-center gap-2">
                        {el.icon}
                        {el.title}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
