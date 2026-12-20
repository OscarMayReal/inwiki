import { trpc } from "@/app/trpc/client";
import { Button } from "@workspace/ui/components/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@workspace/ui/components/dialog";
import { Field, FieldTitle } from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input";
import { PlusCircleIcon, XIcon } from "lucide-react";
import { useState } from "react";

export function CreatePageDialog({open, setOpen, spaceId}: {open: boolean, setOpen: (data: boolean) => void, spaceId: string}) {
    const [pageName, setPageName] = useState("")
    const space = trpc.space.get.useQuery({id: spaceId})
    const createPage = trpc.space.createPage.useMutation({
        onSuccess: () => {
            space.refetch().then(() => {
                setPageName("")
                setOpen(false)
            })
        }
    })
    return <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>
                    Create Page
                </DialogTitle>
                <DialogDescription>
                    Create a new page
                </DialogDescription>
            </DialogHeader>
            <Field>
                <FieldTitle>Page Name</FieldTitle>
                <Input value={pageName} onChange={(ev) => setPageName(ev.target.value)} />
            </Field>
            <DialogFooter>
                <Button variant={"outline"} onClick={() => {
                    setPageName("")
                    setOpen(false)
                }}>
                    <XIcon /> Cancel
                </Button>
                <Button onClick={() => {
                    createPage.mutate({name: pageName, spaceId})
                }}>
                    <PlusCircleIcon /> Create Page
                </Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
}