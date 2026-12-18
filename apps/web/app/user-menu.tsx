"use client"

import { Button } from "@workspace/ui/components/button"
import { LogOutIcon, UserCog2Icon, UserCogIcon, UserIcon } from "lucide-react"
import { useAuth } from "./auth-provider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@workspace/ui/components/tooltip"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@workspace/ui/components/dropdown-menu"

export function UserMenu() {
  const { user } = useAuth()

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger render={<DropdownMenuTrigger render={<Button
          variant="ghost"
          size="icon"
        >
          <UserIcon />
        </Button>} />} />
        <TooltipContent>
          Quntem Account ({user?.name})
        </TooltipContent>
      </Tooltip>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />Profile
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserCogIcon />Settings
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive">
          <LogOutIcon /> Log Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
