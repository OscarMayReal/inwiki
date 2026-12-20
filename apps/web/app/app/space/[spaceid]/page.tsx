"use client"
import { trpc } from "@/app/trpc/client"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import { Usable, use } from "react"
import { Item, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@workspace/ui/components/item"
import { BookIcon, BookOpenIcon, FileIcon, UsersIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import { Separator } from "@workspace/ui/components/separator"

export default function({params}: {params: Usable<{spaceid: string}>}) {
    const {spaceid} = use(params)
    const pageSwitcherArea = document.getElementById("PageSwitcherArea")
    const router = useRouter()
    const pathname = usePathname()
    const space = trpc.space.get.useQuery({
        id: spaceid
    })

    return <div className="flex flex-col">
        <Tabs className="gap-0">
            <div className="flex flex-col">
                <Item className="ml-2 h-[48px]">
                    <ItemMedia variant={"icon"}>
                        <BookOpenIcon />
                    </ItemMedia>
                    <ItemContent>
                        <ItemTitle>{space.data?.name}</ItemTitle>
                    </ItemContent>
                </Item>
                <div className="w-full border-b-1 flex flex-row items-center pl-2.5">
                    <TabsList variant={"line"}>
                        <TabsTrigger value={"pages"}>
                            <FileIcon /> Pages
                        </TabsTrigger>
                        <TabsTrigger value={"members"}>
                            <UsersIcon /> Members
                        </TabsTrigger>
                    </TabsList>
                </div>
            </div>
            <TabsContent value="pages" className="p-4">
                <ItemGroup className="flex flex-col gap-0 w-full max-w-2xl mx-auto rounded-lg border-1 overflow-hidden">
                    {space.data?.pages.map((item, index) => {
                        return <div>
                            {index !== 0 && <Separator />}
                            <Item className="hover:bg-foreground/5" onClick={() => {
                                router.push("/app/space/" + spaceid + "/page/" + item.id)
                            }}>
                                <ItemMedia variant={"icon"}>
                                    <FileIcon />
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>
                                        {item.name}
                                    </ItemTitle>
                                </ItemContent>
                            </Item>
                        </div>
                    })}
                </ItemGroup>
            </TabsContent>
            <TabsContent value="members">

            </TabsContent>
        </Tabs>
    </div>
}