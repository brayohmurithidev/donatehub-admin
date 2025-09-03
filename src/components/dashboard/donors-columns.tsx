import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Trash2, Mail, Phone, MapPin, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Donor {
  id: string
  name: string
  email: string
  phone: string
  location: string
  totalDonated: number
  campaignsSupported: number
  lastDonation: string
  status: 'active' | 'inactive' | 'premium'
  avatar: string
}

const getStatusColor = (status: Donor['status']) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    case 'inactive':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    case 'premium':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
  }
}

export const donorsColumns: ColumnDef<Donor>[] = [
  {
    accessorKey: "name",
    header: "Donor",
    cell: ({ row }) => {
      const donor = row.original
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={donor.avatar} alt={donor.name} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {donor.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium">{donor.name}</span>
            <span className="text-sm text-muted-foreground">
              {donor.email}
            </span>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "phone",
    header: "Contact",
    cell: ({ row }) => {
      const donor = row.original
      return (
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{donor.phone}</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{donor.email}</span>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <MapPin className="h-4 w-4 text-muted-foreground" />
        <span>{row.getValue("location")}</span>
      </div>
    ),
  },
  {
    accessorKey: "totalDonated",
    header: "Total Donated",
    cell: ({ row }) => {
      const amount = row.getValue("totalDonated") as number
      return (
        <div className="font-medium text-green-600 dark:text-green-400">
          ${amount.toLocaleString()}
        </div>
      )
    },
  },
  {
    accessorKey: "campaignsSupported",
    header: "Campaigns",
    cell: ({ row }) => {
      const count = row.getValue("campaignsSupported") as number
      return (
        <div className="flex items-center gap-1">
          <Heart className="h-4 w-4 text-muted-foreground" />
          <span>{count}</span>
        </div>
      )
    },
  },
  {
    accessorKey: "lastDonation",
    header: "Last Donation",
    cell: ({ row }) => {
      const date = row.getValue("lastDonation") as string
      return (
        <div className="text-sm">
          {new Date(date).toLocaleDateString()}
        </div>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge className={cn('capitalize', getStatusColor(status as Donor['status']))}>
          {status}
        </Badge>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const donor = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => console.log('View donor:', donor)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log('Edit donor:', donor)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Donor
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => console.log('Delete donor:', donor)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Donor
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
