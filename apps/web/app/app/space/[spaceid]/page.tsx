"use client"
import { trpc } from "@/app/trpc/client"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import { Usable, use, useState } from "react"
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@workspace/ui/components/item"
import { BookIcon, BookOpenIcon, FileIcon, MoreHorizontalIcon, TrashIcon, UsersIcon, XIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import { Separator } from "@workspace/ui/components/separator"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/dropdown-menu"
import { Button } from "@/components/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/dialog"

export default function({params}: {params: Usable<{spaceid: string}>}) {
    const {spaceid} = use(params)
    const pageSwitcherArea = document.getElementById("PageSwitcherArea")
    const router = useRouter()
    const pathname = usePathname()
    const space = trpc.space.get.useQuery({
        id: spaceid
    })

    const deletePage = trpc.space.deletePage.useMutation({
        onSuccess: () => {
            space.refetch()
            setPageToDelete(null)
        }
    })

    const [pageToDelete, setPageToDelete] = useState<string | null>(null)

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
                <Dialog open={pageToDelete !== null} onOpenChange={(change) => {if (change == false) setPageToDelete(null)}}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Delete Document</DialogTitle>
                            <DialogDescription>This cannot be undone</DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant={"outline"} onClick={() => setPageToDelete(null)}>
                                <XIcon /> Cancel
                            </Button>
                            <Button variant={"destructive"} onClick={() => deletePage.mutate({id: pageToDelete})}>
                                <TrashIcon /> Delete
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
                <ItemGroup className="flex flex-col gap-0 w-full max-w-2xl mx-auto rounded-lg border-1 overflow-hidden">
                    {space.data?.pages.map((item, index) => {
                        return <div>
                            {index !== 0 && <Separator />}
                            <Item className="hover:bg-foreground/5 py-1" onClick={() => {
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
                                <ItemActions className="p-0" onClick={(ev) => ev.stopPropagation()}>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger render={<Button variant="ghost" size="icon"><MoreHorizontalIcon /></Button>} />
                                        <DropdownMenuContent>
                                            <DropdownMenuItem variant="destructive" onClick={() => setPageToDelete(item.id)}>
                                                <TrashIcon /> Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </ItemActions>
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