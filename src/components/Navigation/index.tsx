'use client'
import { useMemo, useEffect } from 'react'
import { Calendar, Home, Inbox, Search, Settings } from 'lucide-react'
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  SidebarProvider,
  x,
} from '../ui/sidebar'
import { NavHamburger } from '../Hamberger'
const AsideItems = [
  {
    title: 'Home',
    url: '#',
    icon: Home,
  },
  {
    title: 'Inbox',
    url: '#',
    icon: Inbox,
  },
  {
    title: 'Calendar',
    url: '#',
    icon: Calendar,
  },
  {
    title: 'Search',
    url: '#',
    icon: Search,
  },
  {
    title: 'Settings',
    url: '#',
    icon: Settings,
  },
]
export const baseClass = 'nav'

export function Navigation() {
  return (
    <div className={'h-[5.2rem] w-full px-2 py-4 rounded-xs '}>
      <h1 className="text-3xl font-bold ">Before Dashboard</h1>
    </div>
  )
}

export function BeforeLinks() {
  return (
    <div>
      <h1 className="text-3xl text-[#7e8a1e] font-semibold">Before Links</h1>
    </div>
  )
}

export function AsideProvider() {
  useEffect(() => {}, [])
  return (
    <>
      <SidebarProvider
        data-as="aside-provider"
        defaultOpen={true}
        open={true}
        style={{
          '--sidebar-width': '20rem',
          '--sidebar-width-mobile': '20rem',
        }}
        className="list-none"
      >
        <Aside />
        <span className="aside-trigger">
          <SidebarTrigger />
        </span>
      </SidebarProvider>
    </>
  )
}

export function Aside() {
  return (
    <Sidebar data-as="aside" collapsible="icon">
      <SidebarHeader>
        <h3 className="text-3xl text-[#ffedee]">Sidebar Header</h3>
      </SidebarHeader>
      {/* <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="list-none">
              {AsideItems.map((item) => (
                <SidebarMenuItem key={item.title} className="list-none">
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="text-3xl text-[#ffdeed] font-semibold" />
                      <span className="text-3xl text-[#ffdeed]">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent> */}
    </Sidebar>
  )
}
