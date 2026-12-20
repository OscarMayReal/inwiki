"use client"

import { trpc } from "@/app/trpc/client"
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenuButton } from "@workspace/ui/components/sidebar"
import { BookIcon } from "lucide-react"
import { useRouter } from "next/navigation"

export default function InWikiHome() {
  const spaces = trpc.space.list.useQuery()
  const router = useRouter()

  return <main className="p-6">
    <SidebarGroup className="pt-1 pb-1">
      <SidebarGroupLabel>Your Spaces</SidebarGroupLabel>
      <SidebarGroupContent>
        {spaces.data && spaces.data.length > 0 ? spaces.data.map(item => <SidebarMenuButton
          key={item.id}
          onClick={() => router.push("/app/space/" + item.id)}
        >
          <BookIcon /> {item.name}
        </SidebarMenuButton>) : <p className="text-xs text-secondary-foreground/50 w-full items-center flex flex-col p-4">No Spaces</p>}
      </SidebarGroupContent>
    </SidebarGroup>
  </main>
}
