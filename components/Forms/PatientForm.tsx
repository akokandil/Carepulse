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
import { UserFormValidation } from "@/lib/validation";
import { PatientFormValidation } from "@/lib/validation"
import { useRouter } from "next/navigation";
import { createUser } from "@/lib/actions/patient.actions";

export enum FormFieldType{
  INPUT = 'input',
  TEXTAREA = "textarea",
  CHECKBOX = "checkbox",
  PHONEـINPUT = 'phoneInput',
  DATEـPICKER = 'dataPicker',
  SELECT = 'select',
  SKELETON = 'skeleton',
}



export default function PatientForm() {

  const router = useRouter();
  const [isLoading, setisLoading] = useState(false);
  const form = useForm<z.infer<typeof UserFormValidation>, unknown ,z.output<typeof UserFormValidation>>({
    resolver: zodResolver(UserFormValidation),
    defaultValues: {
      name: "",
      email:"",
      phone: "",
    },
  })


  async function onSubmit({name, email, phone}: z.infer<typeof UserFormValidation>) {
    setisLoading(true);

    try {
      const userData ={name ,email, phone};

      const user = await createUser(userData)
      console.log(userData);
      

      if (user) router.push(`/patients/${user.$id}/register`)
    } catch (error) {
      console.log(error)
    } finally {
      setisLoading(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit ,(errors) =>
    console.log('validation errors:' ,errors)
    )}
    >
      <Card className="w-full max-w-none border-none bg-transparent p-0 shadow-none ring-0">
      <CardHeader>
        <CardTitle>Bug Report</CardTitle>
        <CardDescription>
          Help us improve by reporting bugs you encounter.
        </CardDescription>
      </CardHeader>
        <CardContent>
          {/* <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)} className=" space-y-6 flex-1"> */}
            <section className="mb-12 space-y-4">
              <h1 className="header text-2xl">Hi there👋</h1>
              <p className=" text-dark-700">schedule your first appointment.</p>
            </section>

            <FieldGroup>
              <CustomFormField
                fieldType={FormFieldType.INPUT}
                control={form.control}
                name="name"
                label="Full Name"
                placeholder="Enter your name"
              />

              <CustomFormField
                fieldType={FormFieldType.INPUT}
                control={form.control}
                name="email"
                label="Email Address"
                placeholder="Enter your email"
              />

              <CustomFormField
                fieldType={FormFieldType.PHONEـINPUT}
                control={form.control}
                name="phone"
                label="Phone Number"
                placeholder="Enter your number"
              />

            </FieldGroup>

          {/* </form> */}
        </CardContent>
      
    </Card>
    <SubmitButton isLoading={isLoading} >get started</SubmitButton>
    </form>

    
  )
}

