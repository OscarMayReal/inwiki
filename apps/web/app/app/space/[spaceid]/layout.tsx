"use client"
import { trpc } from "@/app/trpc/client";
import { Separator } from "@workspace/ui/components/separator";
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenuButton } from "@workspace/ui/components/sidebar";
import { BookIcon, FileIcon, UsersIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { JSX, Usable, use } from "react";
import { createPortal } from "react-dom";

export default function SpaceLayout({params, children}: {params: Usable<{spaceid: string}>, children: JSX.Element}) {
    const {spaceid} = use(params)
    const pageSwitcherArea = document.getElementById("PageSwitcherArea")
    const router = useRouter()
    const pathname = usePathname()
    const space = trpc.space.get.useQuery({
        id: spaceid
    })
    
    if (!pageSwitcherArea) return null

    return <div>
        {createPortal(<>
            <Separator className="my-2 mx-4 !w-auto" />
            {/* <div className="ml-4 mt-2">{space.data?.name}</div> */}
            <SidebarGroup className="pt-1 pb-1">
                <SidebarGroupContent>
                    <SidebarMenuButton onClick={() => router.push("/app/space/" + space.data?.id)} isActive={pathname == "/app/space/" + space.data?.id}>
                        <BookIcon />{space.data?.name}
                    </SidebarMenuButton>
                    {/* <SidebarMenuButton>
                        <UsersIcon />Members
                    </SidebarMenuButton> */}
                </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup className="pt-0">
                <SidebarGroupLabel>
                    Pages
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    {space.data && space.data.pages.length > 0 ? space.data.pages.map(item => <SidebarMenuButton key={item.id}>
                        <FileIcon /> {item.name}
                    </SidebarMenuButton>) : <p className="text-xs text-secondary-foreground/50 w-full items-center flex flex-col p-4">No Pages</p>}
                </SidebarGroupContent>
            </SidebarGroup>
        </>, pageSwitcherArea)}
        {children}
    </div>
}