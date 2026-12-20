"use client"
import { Button } from "@workspace/ui/components/button"
import { Separator } from "@workspace/ui/components/separator"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenuButton, SidebarProvider } from "@workspace/ui/components/sidebar"
import { ActivityIcon, BookIcon, BookOpenIcon, FileIcon, HomeIcon, ListIcon, PlusCircleIcon, PlusIcon, SearchIcon } from "lucide-react"
import { UserMenu } from "@/app/user-menu"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@workspace/ui/components/dropdown-menu"
import { CreateSpaceDialog } from "@/components/createSpaceDialog"
import { useState } from "react"
import { useParams } from "next/navigation"
import { CreatePageDialog } from "@/components/createPageDialog"

export default function InWikiLayout({
  children,
}: {
  children: React.ReactNode
}) {
    const params = useParams()
    const [createDialogOpen, setCreateDialogOpen] = useState(false)
    const [createPageOpen, setCreatePageOpen] = useState(false)
  return (
    <SidebarProvider className="relative">
      {/* <div className="fixed top-0 left-0 z-999 flex h-[50px] w-dvw flex-row items-center border-b-1 bg-muted">
        <Button variant={"ghost"} className="mx-2">
          <BookOpenIcon /> InWiki
        </Button>
      </div> */}
      <CreateSpaceDialog open={createDialogOpen} setOpen={setCreateDialogOpen} />
      {typeof params.spaceid === "string" && <CreatePageDialog open={createPageOpen} setOpen={setCreatePageOpen} spaceId={params.spaceid} />}
      <Sidebar>
        {/* <SidebarHeader className="h-[50px]" /> */}
        <SidebarHeader className="pb-0 mb-0 flex flex-row h-auto gap-0">
            <Button variant={"ghost"} className="flex-1 justify-start">
                <BookOpenIcon /> InWiki
            </Button>
            <UserMenu />
            <Button variant={"ghost"} size={"icon"}>
                <SearchIcon />
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant={"ghost"} size={"icon"}>
                    <PlusCircleIcon />
                </Button>} />
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setCreateDialogOpen(true)}>
                        <BookIcon />Space
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled={params.spaceid == undefined} onClick={() => setCreatePageOpen(true)}>
                        <FileIcon />Page
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </SidebarHeader>
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupLabel>
                    Navigation
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenuButton>
                        <HomeIcon /> Home
                    </SidebarMenuButton>
                    <SidebarMenuButton>
                        <ActivityIcon /> Activity
                    </SidebarMenuButton>
                    <SidebarMenuButton>
                        <ListIcon /> Spaces
                    </SidebarMenuButton>
                </SidebarGroupContent>
            </SidebarGroup>
            {/* <SidebarGroup>
                <SidebarGroupLabel>
                    Pinned Spaces
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenuButton>
                        <BookIcon /> Space 1
                    </SidebarMenuButton>
                    <SidebarMenuButton>
                        <BookIcon /> Space 2
                    </SidebarMenuButton>
                    <SidebarMenuButton>
                        <BookIcon /> Space 3
                    </SidebarMenuButton>
                </SidebarGroupContent>
            </SidebarGroup> */}
            <div id="PageSwitcherArea">
            </div>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
