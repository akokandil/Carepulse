"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import CustomFormField from "../CustomFormField";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import SubmitButton from "../ui/SubmitButton";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormFieldType } from "./PatientForm";
import { Doctors } from "@/constants";
import { SelectItem } from "../ui/select";
import Image from "next/image";
import { AppointmentFormValidation, getAppointmentSchema } from "@/lib/validation"
import { CreateAppointment, updateAppointment } from "@/lib/actions/appointment.actions";
import { Status } from "@/types";
import { Appointment } from "@/types/appwrite.types";

type AppointmentFormValues = z.infer<typeof AppointmentFormValidation>


 export default function AppointmentForm ({
  userId,patientId,type ,appointment,setOpen
}:{
  userId:string;
  patientId:string;
  type:"create" | "cancel"|"schedule";
  appointment?:Appointment;
  setOpen?:(open:boolean) => void;
  
}
  )   {

  const router = useRouter();
  const [isLoading, setisLoading] = useState(false);

  const form = useForm<AppointmentFormValues>({
  resolver: zodResolver(getAppointmentSchema(type)),
  defaultValues: {
    primaryPhysician: appointment ? appointment.primaryPhysician :'',
    schedule: appointment? new Date(appointment.schedule):new Date(),
    reason: appointment ? appointment.reason :'',
    note: appointment ? appointment.note :'',
    cancellationReason: appointment?.cancellationReason ||'',
  },
  })


  async function onSubmit(values: AppointmentFormValues ) {
    setisLoading(true);

    let status ;
    switch (type) {

    case 'schedule':
      status = 'scheduled'
      break

    case 'create':
      status = 'pending'
      break

    case 'cancel':
      status = 'cancelled'
      break

    default:
      status='pending';
      
    }

    try {
      if (type === 'create' && patientId) {
         const appointmentData = {
          userId,
          patient:patientId,
          primaryPhysician:values.primaryPhysician,
          schedule: new Date(values.schedule),
          reason:values.reason,
          note:values.note,
          status:status as Status,
         }
      
      const appointment = await CreateAppointment(appointmentData)

      if (appointment) {
        form.reset();
        router.push(`/patients/${userId}/new-appointment/success?appointmentId=${appointment.$id}`)
        
      }
    } else{
      const appointmentToUpdate ={
        userId,
        appointmentId:appointment?.$id!,
        appointment:{
          primaryPhysician:values?.primaryPhysician,
          schedule: new Date(values?.schedule),
          status: status as Status,
          cancellationReason:values?.cancellationReason,
        },
        type
      }

      const updatedAppointment = await updateAppointment (appointmentToUpdate);


      if (updatedAppointment) {
        setOpen && setOpen?.(false);
        form.reset();
      }

    }


    } catch (error) {
      console.log(error)
    } finally {
      setisLoading(false)
    }
  }

  let buttonLabel;
  switch (type) {
    case 'schedule':
      buttonLabel = 'Schedule Appointment'
      break;

    case 'create':
      buttonLabel = 'Create Appointment'
      break;
    case 'cancel':
      buttonLabel = 'Cancel Appointment'
      break;


    default:
      break;
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit ,(errors) =>
    console.log('validation errors:' ,errors)
    )} className="w-full space-y-6 "
    >
      {type === 'create'  &&   <section className="mb-12 space-y-4 ">
              <h1 className="header text-2xl ">New Appointment</h1>
              <p className=" text-dark-700">request a new appointment.</p>
            </section>}

      {type !== 'cancel' && (
        <>
          <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="primaryPhysician"
              label="primary Physician"
              placeholder="select a Physician"
              >
                {Doctors.map((doctor) =>(
                  <SelectItem key={doctor.name} value={doctor.name}>
                    <div className="flex cursor-pointer items-center">
                      <Image 
                        src={doctor.image}
                        height={32}
                        width={32}
                        alt={doctor.name}
                        className="rounded-full border border-dark-500"
                      />
                      <p>{doctor.name}</p>

                    </div>

                  </SelectItem>

                ))}
        </CustomFormField>

        <CustomFormField 
            fieldType={FormFieldType.DATEـPICKER}
            control={form.control}
            name="schedule"
            label ="Expected appointment date"
            showTimeSelect
            dateFormat="MM/dd/yyyy - h:mm aa"
        />

        <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField 
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}          
              name="reason"
              label="Reason for appointment"
              placeholder="Enter reason for appointment"
            />

            <CustomFormField 
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}          
              name="note"
              label="Notes"
              placeholder="Enter notes"
            />
        </div>
      </>
      )}

      {type === "cancel" && (
        <CustomFormField 
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}          
              name="cancellationReason"
              label="Reason for cancellation"
              placeholder="Enter reason for cancellation"
            />
      )}

            
    <SubmitButton isLoading={isLoading} className={`${type === 'cancel' ?
      'shad-danger-btn':'shad-primary-btn'} w-full`}>{buttonLabel}</SubmitButton>
    </form>

    
  )
}

