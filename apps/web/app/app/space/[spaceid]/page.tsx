"use client"
import { trpc } from "@/app/trpc/client"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import { use, useState } from "react"
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@workspace/ui/components/item"
import { BookIcon, BookOpenIcon, FileIcon, MoreHorizontalIcon, PlusCircleIcon, TrashIcon, UserIcon, UserPlusIcon, UsersIcon, XIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import { Separator } from "@workspace/ui/components/separator"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/dropdown-menu"
import { Button } from "@/components/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/dialog"
import { Field, FieldTitle } from "@/components/field"
import { Input } from "@/components/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select"

const roleOptions = [
    { value: "OWNER", label: "Owner" },
    { value: "MEMBER", label: "Member" },
    { value: "VIEWER", label: "Viewer" },
] as const
type InviteRole = typeof roleOptions[number]["value"]

export default function({params}: {params: Promise<{spaceid: string}>}) {
    const {spaceid} = use(params)
    const router = useRouter()
    const pathname = usePathname()
    const [addUserDialogOpen, setAddUserDialogOpen] = useState(false)
    const [newUserEmail, setNewUserEmail] = useState("")
    const [newUserRole, setNewUserRole] = useState<InviteRole>("MEMBER")
    const space = trpc.space.get.useQuery({
        id: spaceid
    })
    const membership = trpc.space.getMembership.useQuery({ spaceId: spaceid })

    const deletePage = trpc.space.deletePage.useMutation({
        onSuccess: () => {
            space.refetch()
            setPageToDelete(null)
        }
    })

    const deleteMembership = trpc.space.DeleteMembership.useMutation({
        onSuccess: () => {
            space.refetch()
            setMembershipToDelete(null)
        }
    })

    const addUser = trpc.space.inviteMember.useMutation({
        onSuccess: () => {
            space.refetch()
            setAddUserDialogOpen(false)
            setNewUserEmail("")
            setNewUserRole("MEMBER")
        }
    })

    const [pageToDelete, setPageToDelete] = useState<string | null>(null)
    const [membershipToDelete, setMembershipToDelete] = useState<string | null>(null)

    return <div className="flex flex-col">
        <Tabs className="gap-0">
            <div className="flex flex-col">
                <Item className="pl-5 h-[48px]">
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
                            <Button variant={"destructive"} onClick={() => { if (pageToDelete) deletePage.mutate({id: pageToDelete}) }}>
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
            <TabsContent value="members" className="p-4">
                <Dialog open={membershipToDelete !== null} onOpenChange={(change) => {if (change == false) setMembershipToDelete(null)}}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Remove User</DialogTitle>
                            <DialogDescription>You can add them back again later</DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant={"outline"} onClick={() => setMembershipToDelete(null)}>
                                <XIcon /> Cancel
                            </Button>
                            <Button variant={"destructive"} onClick={() => { if (membershipToDelete) deleteMembership.mutate({id: membershipToDelete}) }}>
                                <TrashIcon /> Remove
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
                <Dialog open={addUserDialogOpen} onOpenChange={setAddUserDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add User</DialogTitle>
                        </DialogHeader>
                        <Field>
                            <FieldTitle>User Email</FieldTitle>
                            <Input value={newUserEmail} onChange={(ev) => setNewUserEmail(ev.target.value)} />
                        </Field>
                        <Field>
                            <FieldTitle>Role</FieldTitle>
                            <Select value={newUserRole} onValueChange={(value) => { if (value) setNewUserRole(value as InviteRole) }} items={roleOptions}>
                                <SelectTrigger aria-label="Role" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {roleOptions.map((role) => <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>)}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        {addUser.error && <p role="alert" className="text-sm text-destructive">{addUser.error.message}</p>}
                        <DialogFooter>
                            <Button variant={"outline"} onClick={() => setAddUserDialogOpen(false)}>
                                <XIcon /> Cancel
                            </Button>
                            <Button disabled={addUser.isPending} onClick={() => addUser.mutate({
                                spaceId: spaceid,
                                email: newUserEmail,
                                role: newUserRole
                            })}>
                                <PlusCircleIcon /> Invite
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
                <div className="mx-auto w-full max-w-2xl mb-4 rounded-lg overflow-hidden">
                    <Button className="w-full" onClick={() => setAddUserDialogOpen(true)}>
                        <UserPlusIcon /> Invite User
                    </Button>
                </div>
                <ItemGroup className="flex flex-col gap-0 w-full max-w-2xl mx-auto rounded-lg border-1 overflow-hidden">
                    {space.data?.members.map((item, index) => {
                        return <div>
                            {index !== 0 && <Separator />}
                            <Item className="hover:bg-foreground/5 py-1" onClick={() => {
                                router.push("/app/space/" + spaceid + "/page/" + item.id)
                            }}>
                                <ItemMedia variant={"icon"}>
                                    <UserIcon />
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>
                                        {item.user.name}
                                    </ItemTitle>
                                </ItemContent>
                                {membership.data?.role === "OWNER" && membership.data.id !== item.id && <ItemActions className="p-0" onClick={(ev) => ev.stopPropagation()}>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger render={<Button variant="ghost" size="icon"><MoreHorizontalIcon /></Button>} />
                                        <DropdownMenuContent>
                                            <DropdownMenuItem variant="destructive" onClick={() => setMembershipToDelete(item.id)}>
                                                <TrashIcon /> Remove
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </ItemActions>}
                            </Item>
                        </div>
                    })}
                </ItemGroup>
            </TabsContent>
        </Tabs>
    </div>
}
