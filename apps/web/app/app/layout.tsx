"use client"
import { Button } from "@workspace/ui/components/button"
import { Separator } from "@workspace/ui/components/separator"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenuButton, SidebarProvider } from "@workspace/ui/components/sidebar"
import { BookIcon, BookOpenIcon, FileIcon, HomeIcon, PlusCircleIcon, SearchIcon } from "lucide-react"
import { UserMenu } from "@/app/user-menu"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@workspace/ui/components/dropdown-menu"
import { CreateSpaceDialog } from "@/components/createSpaceDialog"
import { useEffect, useState } from "react"
import { useParams, usePathname, useRouter } from "next/navigation"
import { CreatePageDialog } from "@/components/createPageDialog"
import { Command, CommandDialog, CommandInput, CommandItem, CommandList, CommandEmpty, CommandGroup } from "@/components/command"
import { trpc } from "@/app/trpc/client"

export default function InWikiLayout({
  children,
}: {
  children: React.ReactNode
}) {
    const params = useParams()
    const pathname = usePathname()
    const router = useRouter()
    const [createDialogOpen, setCreateDialogOpen] = useState(false)
    const [createPageOpen, setCreatePageOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const spaceId = typeof params.spaceid === "string" ? params.spaceid : undefined
    const space = trpc.space.get.useQuery({ id: spaceId ?? "" }, { enabled: !!spaceId })

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault()
                if (spaceId) setSearchOpen(open => !open)
            }
        }
        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [spaceId])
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
            <Button variant={"ghost"} size={"icon"} disabled={!spaceId} aria-label="Search pages" onClick={() => setSearchOpen(true)}>
                <SearchIcon />
            </Button>
            <CommandDialog title="Search this space" description="Search pages in the current space" open={searchOpen && !!spaceId} onOpenChange={setSearchOpen}>
                <Command>
                    <CommandInput placeholder="Search pages..." />
                    <CommandList>
                        <CommandEmpty>{space.isLoading ? "Loading pages..." : "No pages found."}</CommandEmpty>
                        <CommandGroup heading="Pages">
                            {space.data?.pages.map(page => <CommandItem key={page.id} value={page.name} onSelect={() => {
                                router.push(`/app/space/${spaceId}/page/${page.id}`)
                                setSearchOpen(false)
                            }}>
                                <FileIcon />{page.name}
                            </CommandItem>)}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </CommandDialog>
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
                    <SidebarMenuButton isActive={pathname === "/app"} onClick={() => router.push("/app")}>
                        <HomeIcon /> Home
                    </SidebarMenuButton>
                    {/* <SidebarMenuButton>
                        <ActivityIcon /> Activity
                    </SidebarMenuButton> */}
                    {/* <SidebarMenuButton>
                        <ListIcon /> Spaces
                    </SidebarMenuButton> */}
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
            <div id="PageSwitcherArea" />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
