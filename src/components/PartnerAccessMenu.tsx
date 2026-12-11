import { ChevronDown, KeyRound, UserRoundPlus } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type PartnerPath = '/login' | '/b2b-partner'
type PartnerMenuProps = { onNavigate: (path: PartnerPath) => void }

export function PartnerAccessDropdown({ onNavigate }: PartnerMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" className="partner-menu-trigger" aria-label="Open partner access menu" />}
      >
        Partner access <ChevronDown aria-hidden="true" className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="partner-menu-content">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="partner-menu-label">Zaanyan for agencies</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="partner-menu-item" onClick={() => onNavigate('/login')}>
            <KeyRound aria-hidden="true" /> Agent Login
          </DropdownMenuItem>
          <DropdownMenuItem className="partner-menu-item" onClick={() => onNavigate('/b2b-partner')}>
            <UserRoundPlus aria-hidden="true" /> Become a Partner
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function PartnerNavDropdown() {
  const navigate = useNavigate()
  return <PartnerAccessDropdown onNavigate={(to) => navigate({ to: to as never })} />
}
