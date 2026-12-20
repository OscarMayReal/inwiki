"use client"
import { trpc } from "@/app/trpc/client";
import { EMPTY_EDITOR_VALUE, PlateEditor } from "@/components/editor/plate-editor";
import type { Value } from "platejs";
import { Button } from "@workspace/ui/components/button";
import { FileIcon, SaveIcon } from "lucide-react";
import { Usable, use, useEffect, useState } from "react";
import { useWebMCP } from "use-webmcp-tool";

export default function({params}: {params: Usable<{spaceid: string, pageid: string}>}) {
    const {spaceid, pageid} = use(params)
    const [value, setValue] = useState<Value | null>(null)
    const page = trpc.space.getPage.useQuery({
        id: pageid
    })
    const membership = trpc.space.getMembership.useQuery({
        spaceId: spaceid
    })
    const saveMutation = trpc.space.updatePage.useMutation({
        onSuccess: () => {
            page.refetch()
        }
    })
    useEffect(() => {
        if (value === null && !page.isLoading && !page.error && page.data !== null) {
            setValue(Array.isArray(page.data?.content) ? page.data.content as Value : EMPTY_EDITOR_VALUE)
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

    if (value == null) return null

    return <div className="flex flex-col w-full h-full">
        <div className="h-[48px] w-full flex flex-row border-b-1 items-center shrink-0">
            <Button className="ml-2" variant={"ghost"}>
                <FileIcon /> {page.data?.name}
            </Button>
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
