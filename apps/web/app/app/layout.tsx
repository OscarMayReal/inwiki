import { Button } from "@workspace/ui/components/button"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenuButton, SidebarProvider } from "@workspace/ui/components/sidebar"
import { ActivityIcon, BookOpenIcon, HomeIcon, ListIcon, PlusCircleIcon, PlusIcon, SearchIcon, UserIcon } from "lucide-react"

export default function InWikiLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider className="relative">
      {/* <div className="fixed top-0 left-0 z-999 flex h-[50px] w-dvw flex-row items-center border-b-1 bg-muted">
        <Button variant={"ghost"} className="mx-2">
          <BookOpenIcon /> InWiki
        </Button>
      </div> */}
      <Sidebar>
        {/* <SidebarHeader className="h-[50px]" /> */}
        <SidebarHeader className="pb-0 mb-0 flex flex-row h-auto gap-0">
            <Button variant={"ghost"} className="flex-1 justify-start">
                <BookOpenIcon /> InWiki
            </Button>
            <Button variant={"ghost"} size={"icon"}>
                <UserIcon />
            </Button>
            <Button variant={"ghost"} size={"icon"}>
                <SearchIcon />
            </Button>
            <Button variant={"ghost"} size={"icon"}>
                <PlusCircleIcon />
            </Button>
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
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
