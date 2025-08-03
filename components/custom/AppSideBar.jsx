"use client"
import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import { Button } from '../ui/button'
import { MessageCircleCode, PanelLeftClose } from 'lucide-react'
import WorkspaceHistory from './WorkspaceHistory'
import SideBarFooter from './SideBarFooter'

function AppSideBar() {
  const { setOpen } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <Image src="/logo.png" alt="logo" width={50} height={50} />

          {/* Exit button */}
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 cursor-pointer"
            onClick={() => setOpen(false)}
          >
            <PanelLeftClose className="w-5 h-5" />
          </Button>
        </div>
      </SidebarHeader>

      <div className="px-4 pb-2">
        <Button className="w-full text-sm py-5 rounded-lg">
          <MessageCircleCode className="mr-2 h-5 w-5" />
          Start New Chat
        </Button>
      </div>

      <SidebarContent className="p-4">
        <SidebarGroup>
          <WorkspaceHistory />
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SideBarFooter />
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSideBar
