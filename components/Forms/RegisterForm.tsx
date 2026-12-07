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
// import { UserFormValidation } from "@/lib/validation";
import { PatientFormValidation } from "@/lib/validation"
import { useRouter } from "next/navigation";
import { createUser, registerPatient } from "@/lib/actions/patient.actions";
import { FormFieldType } from "./PatientForm";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Doctors, GenderOptions, IdentificationTypes, PatientFormDefaultValues } from "@/constants";
import { RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { SelectItem } from "../ui/select";
import Image from "next/image";
import FileUploader from "../FileUploader";
import { User } from "@/types";


const RegisterForm=({user}: {user:User}) => {

  const router = useRouter();
  const [isLoading, setisLoading] = useState(false);
  type PatientFormValues = z.infer<typeof PatientFormValidation>

  const form = useForm<PatientFormValues>({
    resolver: zodResolver(PatientFormValidation),
    defaultValues: {
      ...PatientFormDefaultValues,
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
  })


  async function onSubmit(values: z.infer<typeof PatientFormValidation>) {
    setisLoading(true);

    let formData;

    if(values.identificationDocument && values.identificationDocument.length > 0){
      const blobFile =new Blob([values.identificationDocument[0]],{
        type: values.identificationDocument[0].type,
      })
      formData= new FormData();
      formData.append('blobFile',blobFile);
      formData.append('fileName',values.identificationDocument[0].name)
    }

    try {
      const PatientData = { 
        ...values,
        userId:user.$id,
        birthDate:new Date(values.birthDate),
        identificationDocument:formData,
      }
      
      // @ts-ignore
      const patient = await registerPatient(PatientData)

      if (patient) router.push(`/patients/${user.$id}/new-appointment`) 
    } catch (error) {
      console.log(error)
      throw error
    } finally {
      setisLoading(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12 flex-1 border-none w-full">
      <Card className=" w-full max-w-none border-none bg-transparent p-0 shadow-none ring-0 ">

        <section>
          <CardHeader className="space-y-4">
            <CardTitle className="text-2xl">Welcome 👋</CardTitle>
            <CardDescription>
              Let us know more about yourself.
            </CardDescription>
          </CardHeader>
        </section>

        <section className="space-y-6"> 
          <CardContent>  
            <div className="mb-9 space-y-1"> 
              <h2 className="sub-header text-xl">Personal Information</h2> 
            </div>  
          </CardContent>                  
        </section>

        <CardContent>
          {/* <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)} className=" space-y-6 flex-1"> */}
            <FieldGroup>
              <CustomFormField
                fieldType={FormFieldType.INPUT}
                control={form.control}
                name="name"
                label="Full name"
                placeholder="Enter your name"
              />
            </FieldGroup>
          {/* </form> */}
        </CardContent>

        <CardContent className="space-y-6">
          

          <div className="flex flex-col gap-6 xl:flex-row">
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

          </div>
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.DATEـPICKER}
              control={form.control}
              name="birthDate"
              label="Date Of Birth"
              placeholder="birthDate"
            />

            <CustomFormField
              fieldType={FormFieldType.SKELETON}
              control={form.control}
              name="gender"
              label="Gender"
              renderSkeleton={(field) =>
               
                  <RadioGroup 
                  className="flex flex-row flex-wrap items-center gap-6 min-h-11 " 
                  onValueChange={field.onChange}
                  defaultValue={field.value}>
                    {GenderOptions.map((option) =>
                    (
                      <div key={option} className=" radio-group">
                        <RadioGroupItem value=
                        {option} id={option}/>
                        <Label htmlFor={option} className="cursor-pointer capitalize">
                          {option}
                        </Label>
                      </div>

                    ))}
                  </RadioGroup>
              }
            />
          </div>



          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="address"
              label="Address"
              placeholder="Enter your address"
            /> 

            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="occupation"
              label="occupation"
              placeholder="Software Engineer"
            />
          </div>

          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="emergencyContactName"
              label="Emergency name"
              placeholder="Guardian name"
            />

            <CustomFormField
              fieldType={FormFieldType.PHONEـINPUT}
              control={form.control}
              name="emergencyContactNumber"
              label="Emergency contact number"
              placeholder="Enter emergency number"
            />

          </div>

        <section className="space-y-6"> 
          <CardContent>  
            <div className="mb-9 space-y-1"> 
              <h2 className="sub-header text-xl">Medical Information</h2> 
            </div>  
          </CardContent>
        </section>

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

          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="insuranceProvider"
              label="insurance provider"
              placeholder="BlueCross BlueShield"
            /> 

            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="insurancePolicyNumber"
              label="insurance Policy Number"
              placeholder="ABC12345678"
            />

          </div>

          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="allergies"
              label="Allergies (if any)"
              placeholder="peanuts,penicillin,pollen"
            /> 

            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="currentMedication"
              label="Current Medication (if any)"
              placeholder="bruffen 400,septazole"
            />

          </div>

          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="familyMedicalHistory"
              label="familly Medical History"
              placeholder="blood prressure,cancer"
            /> 

            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="pastMedicalHistory"
              label="past Medical History"
              placeholder="Appendectomy,flu"
            />
          </div>

        <section className="space-y-6"> 
          <CardContent>  
            <div className="mb-9 space-y-1"> 
              <h2 className="sub-header text-xl">Identification and Verification</h2> 
            </div>  
          </CardContent>
        </section>

        <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="identificationType"
              label="identification Type"
              placeholder="select an identification Type"
              >
                {IdentificationTypes.map((type) =>(
                  <SelectItem key={type} value={type}>
                    {type}

                  </SelectItem>

                ))}
        </CustomFormField>



          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="identificationNumber"
              label="identification Number"
              placeholder="123456789"
            /> 

          </div>

          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.SKELETON}
              control={form.control}
              name="identificationDocument"
              label="scanned copy of identification document"
              renderSkeleton={(field) => (
                <RadioGroup>
                  <FileUploader files={field.value} onChange={field.onChange}/>
                </RadioGroup>

              ) }
            />
          </div>

            <section className="space-y-6">
              <CardContent>
                <div className="mb-9 space-y-1">
                  <h2 className="sub-header text-xl">Consent and Privacy</h2>
                </div>
              </CardContent>
            </section>

            <CustomFormField
              fieldType={FormFieldType.CHECKBOX}
              control={form.control}
              name="treatmentConsent"
              label="i consent to treatment "
              
            />
            <CustomFormField
              fieldType={FormFieldType.CHECKBOX}
              control={form.control}
              name="disclosureConsent"
              label="i consent to disclosure information "
              
            />
            <CustomFormField
              fieldType={FormFieldType.CHECKBOX}
              control={form.control}
              name="privacyConsent"
              label="i consent to privacy Policy "
              
            /> 

        </CardContent>
      
    </Card>
    <SubmitButton isLoading={isLoading} >get started</SubmitButton>
    </form>

    
  )
}

export default RegisterForm