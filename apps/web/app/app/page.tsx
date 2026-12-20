"use client"

import { trpc } from "@/app/trpc/client"
import { AuthGuard } from "@/app/auth-guard"
import { createPortal } from "react-dom"
import { Separator } from "@workspace/ui/components/separator"
import { SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenuButton } from "@workspace/ui/components/sidebar"
import { BookIcon } from "lucide-react"
import { useRouter } from "next/navigation"

export default function InWikiHome() {
  const health = trpc.health.useQuery()
  const spaces = trpc.space.list.useQuery()
  const pageSwitcherArea = document.getElementById("PageSwitcherArea")
  const router = useRouter()

  if (!pageSwitcherArea) return null

  return <AuthGuard>
    <div className="p-6">
      {createPortal(<>
        {/* <Separator className="mt-2 mx-4 !w-auto" /> */}
        <SidebarGroup>
            <SidebarGroupLabel>
                Your Spaces
            </SidebarGroupLabel>
            <SidebarGroupContent>
                {spaces.data && spaces.data.length > 0 ? spaces.data.map(item => <SidebarMenuButton key={item.id} onClick={() => router.push("/app/space/" + item.id)}>
                    <BookIcon /> {item.name}
                </SidebarMenuButton>) : <p className="text-xs text-secondary-foreground/50 w-full items-center flex flex-col p-4">No Spaces</p>}
            </SidebarGroupContent>
        </SidebarGroup>
      </>, pageSwitcherArea)}
    </div>
  </AuthGuard>
}
