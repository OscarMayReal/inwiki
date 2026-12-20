"use client"
import { trpc } from "@/app/trpc/client";
import { EMPTY_EDITOR_VALUE, PlateEditor } from "@/components/editor/plate-editor";
import type { Value } from "platejs";
import { Button } from "@workspace/ui/components/button";
import { ChevronDownIcon, FileIcon, SaveIcon, TextIcon, TrashIcon, XIcon } from "lucide-react";
import { use, useEffect, useState } from "react";
import { useWebMCP } from "use-webmcp-tool";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/dialog";
import { Input } from "@/components/input";
import z from "zod";
import { useRouter } from "next/navigation";

export default function({params}: {params: Promise<{spaceid: string, pageid: string}>}) {
    const router = useRouter()
    const {spaceid, pageid} = use(params)
    const [renameOpen, setRenameOpen] = useState(false)
    const [name, setName] = useState("")
    const [value, setValue] = useState<Value | null>(null)
    const [deletePageOpen, setDeletePageOpen] = useState(false)
    const space = trpc.space.get.useQuery({
        id: spaceid
    })
    const page = trpc.space.getPage.useQuery({
        id: pageid
    })
    const deletePage = trpc.space.deletePage.useMutation({
        onSuccess: () => {
            space.refetch()
            router.push("/app/space/" + spaceid)
        }
    })
    const membership = trpc.space.getMembership.useQuery({
        spaceId: spaceid
    })
    const saveMutation = trpc.space.updatePage.useMutation({
        onSuccess: () => {
            page.refetch(),
            space.refetch()
        }
    })

    useEffect(() => {
        if (value === null && !page.isLoading && !page.error && page.data != null) {
            setValue(Array.isArray(page.data?.content) ? page.data.content as Value : EMPTY_EDITOR_VALUE),
            setName(page.data.name)
        }
    }, [value, page.isLoading, page.error, page.data])

    useWebMCP({
        name: "save-page",
        description: "Save the currrent page's content",
        enabled: value !== null,
        execute: async () => {
            if (value === null) throw new Error("Page content is not loaded yet.")
            saveMutation.mutate({ id: pageid, content: value })
        }
    })

    useWebMCP({
        name: "rename-page",
        description: "Rename the current page",
        inputSchema: z.object({
            name: z.string()
        }).toJSONSchema(),
        execute: async (args) => {
            const { name } = z.object({ name: z.string() }).parse(args)
            return await saveMutation.mutateAsync({ id: pageid, name })
        }
    })

    useWebMCP({
        name: "delete-page",
        description: "Delete the current page",
        annotations: { consequentialHint: true },
        execute: async () => {
            return await deletePage.mutateAsync({id: pageid})
        }
    })

    if (value == null) return null

    return <div className="flex flex-col w-full h-full">
        <div className="h-[48px] w-full flex flex-row border-b-1 items-center shrink-0">
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button className="ml-2" variant={"ghost"}>
                    <FileIcon /> {page.data?.name} <ChevronDownIcon />
                </Button>} />
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setRenameOpen(true)}>
                        <TextIcon /> Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onClick={() => setDeletePageOpen(true)}>
                        <TrashIcon />Delete Page
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <Dialog open={renameOpen} onOpenChange={setRenameOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Rename Page</DialogTitle>
                    </DialogHeader>
                    <Input value={name} onChange={(ev) => setName(ev.target.value)} />
                    <DialogFooter>
                        <Button variant={"outline"} onClick={() => setRenameOpen(false)}>
                            <XIcon /> Cancel
                        </Button>
                        <Button onClick={() => {
                            saveMutation.mutate({id: pageid, name: name})
                            setRenameOpen(false)
                        }}><SaveIcon />Rename</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            <Dialog open={deletePageOpen} onOpenChange={setDeletePageOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Page</DialogTitle>
                        <DialogDescription>This cannot be undone</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant={"outline"} onClick={() => setDeletePageOpen(false)}>
                            <XIcon /> Cancel
                        </Button>
                        <Button variant={"destructive"} onClick={() => {
                            deletePage.mutate({id: pageid})
                        }}><TrashIcon />Delete Page</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            <div className="flex-1" />
            <Button
                className="mr-2"
                disabled={saveMutation.isPending || JSON.stringify(value) === JSON.stringify(page.data?.content)}
                onClick={() => saveMutation.mutate({ id: pageid, content: value })}
            >
                <SaveIcon /> Save
            </Button>
        </div>
        <PlateEditor value={value} viewOnly={membership.data?.role == "VIEWER"} setValue={setValue} />
    </div>
}
