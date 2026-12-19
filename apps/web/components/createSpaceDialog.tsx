import { trpc } from "@/app/trpc/client";
import { Button } from "@workspace/ui/components/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@workspace/ui/components/dialog";
import { Field, FieldTitle } from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input";
import { PlusCircleIcon, XIcon } from "lucide-react";
import { useState } from "react";

export function CreateSpaceDialog({open, setOpen}: {open: boolean, setOpen: (data: boolean) => void}) {
    const [spaceName, setSpaceName] = useState("")
    const spaceList = trpc.space.list.useQuery()
    const createSpace = trpc.space.create.useMutation({
        onSuccess: () => {
            spaceList.refetch().then(() => {
                setSpaceName("")
                setOpen(false)
            })
        }
    })
    return <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>
                    Create Space
                </DialogTitle>
                <DialogDescription>
                    Create a new space
                </DialogDescription>
            </DialogHeader>
            <Field>
                <FieldTitle>Space Name</FieldTitle>
                <Input value={spaceName} onChange={(ev) => setSpaceName(ev.target.value)} />
            </Field>
            <DialogFooter>
                <Button variant={"outline"} onClick={() => {
                    setSpaceName("")
                    setOpen(false)
                }}>
                    <XIcon /> Cancel
                </Button>
                <Button onClick={() => {
                    createSpace.mutate({name: spaceName})
                }}>
                    <PlusCircleIcon /> Create Space
                </Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
}