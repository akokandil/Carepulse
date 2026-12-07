"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"

import { MoreHorizontal } from "lucide-react"
import { ArrowUpDown } from "lucide-react"

import StatusBadge from "@/components/StatusBadge"
import { formatDateTime } from "@/lib/utils"
import { Appointment } from "@/types/appwrite.types"
import { Doctors } from "@/constants"
import Image from "next/image"
import AppointmentModal from "../AppointmentModal"




export const columns: ColumnDef<Appointment>[] = [
  {
    header:'ID',
    cell:({row}) => <p className="text-14-medium">{row.index + 1}</p>
  },
  {
    accessorKey:'patient',
    header:'Patient',
    cell: ({row}) =>  {
    const patient = row.original.patient as unknown
    const name =
      typeof patient === "object" && patient !== null
        ? (patient as { name?: string }).name
        : (patient as string)
    return <p className="text-14-medium">{name}</p>
  },
  },

 {
  accessorKey: "status",
  header: "Status",
  cell: ({ row }) => (
    <div className="min-w-28.75">
      <StatusBadge status={row.original.status} />
    </div>
  ),
},

  {
  accessorKey: "schedule",
  header: "Appointment",
  cell: ({ row }) => (
    <p className="text-14-regular min-w-25">
      {formatDateTime(row.original.schedule).dateTime}
    </p>
  ),
},

  
  {
    accessorKey: "primaryPhysician",
    header: () => 'Doctor',
    cell: ({ row }) => {
      const doctor = Doctors.find((doc) => doc.name === row.original.primaryPhysician)
      return (
        <div className="flex items-center gap-3">

          {doctor && (
          <Image
            src={doctor.image}
            alt={doctor.name}
            width={100}
            height={100}
            className="size-8"
          />
        )}
          
          <p className="whitespace-nowrap">Dr.{doctor?.name ?? row.original.primaryPhysician}</p>
        </div>
      )
    
    }
  },
  {
    id: "actions",
    header:() => <div className="pl-4 ">Actions</div>,
    cell: ({ row:{original:data} }) => {
      return(
        <div className="flex gap-1">
          <AppointmentModal 
            type ="schedule"
            patientId={data.patient.$id}
            userId={data.userId}
            appointment={data}
            title="Schedule Appointment"
            description="Please confirm the following details to schedule"
          />
          <AppointmentModal 
            type ="cancel"
            patientId={data.patient.$id}
            userId={data.userId}
            appointment={data}
            title="Cancel Appointment"
            description="Are you sure you want to cancel this appointment?"
          />
        </div>
      )



    },
  },
]
      
      // const payment = row.original
 
      // return (
      //   <DropdownMenu>
      //     <DropdownMenuTrigger render={<Button variant="ghost" className="h-8 w-8 p-0" />}>
      //       <span className="sr-only">Open menu</span>
      //       <MoreHorizontal className="h-4 w-4" />
      //     </DropdownMenuTrigger>

      //     <DropdownMenuContent align="end">
      //       <DropdownMenuGroup>
      //         <DropdownMenuLabel>Actions</DropdownMenuLabel>
      //         <DropdownMenuItem
      //           onClick={() => navigator.clipboard.writeText(payment.id)}
      //         >
      //           Copy payment ID
      //         </DropdownMenuItem>
      //       </DropdownMenuGroup>

      //       <DropdownMenuSeparator />

      //       <DropdownMenuGroup>
      //         <DropdownMenuItem>View customer</DropdownMenuItem>
      //         <DropdownMenuItem>View payment details</DropdownMenuItem>
      //       </DropdownMenuGroup>
      //     </DropdownMenuContent>
      //   </DropdownMenu>
      // )