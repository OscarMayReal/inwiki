import { Button } from "@workspace/ui/components/button";
import { Sidebar, SidebarProvider } from "@workspace/ui/components/sidebar";
import { BookOpenIcon } from "lucide-react";

export default function InWikiLayout({children}: {children: React.JSX.Element}) {
    return <SidebarProvider className="relative">
        <div className="flex flex-row fixed top-0 left-0 h-[50px] w-dvw bg-muted border-b-1 z-999 items-center">
            <Button variant={"ghost"} className="mx-2">
                <BookOpenIcon /> InWiki
            </Button>
        </div>
        <Sidebar>
            
        </Sidebar>
    </SidebarProvider>
}