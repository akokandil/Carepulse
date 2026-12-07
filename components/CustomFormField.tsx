"use client"

import { Control, Controller, FieldPath, FieldValues } from "react-hook-form"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { FormFieldType } from "./Forms/PatientForm"
import { Label } from "./ui/label"
import Image from "next/image"
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'
import { E164Number } from "libphonenumber-js/core"
import { RadioGroup } from "@base-ui/react/radio-group"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "./ui/textarea"

interface CustomProps<T extends FieldValues> {
  control: Control<T, any, any>,
  fieldType:FormFieldType,
  name: FieldPath<T>,
  label?: string,
  placeholder?: string,
  iconSrc?:string,
  iconAlt?:string,
  disabled?:boolean,
  dateFormat?: string,
  showTimeSelect?:boolean,
  children?: React.ReactNode,
  renderSkeleton?:(field:any)=> React.ReactNode,
  
}

const RenderField = <T extends FieldValues>({
  field,
  props,
}: {
  field: any
  props: CustomProps<T>
}) => {
  const { fieldType , iconSrc , iconAlt, placeholder, showTimeSelect,dateFormat,renderSkeleton} =props;

  switch (fieldType) {
    case FormFieldType.INPUT:
      return(
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
           {iconSrc && (
            <Image
              src={iconSrc}
              height={24}
              width={24}
              alt={iconAlt || 'icon'}
              className=" ml-1 bg-dark-400"
            />
           )}
           
            <Input 
             placeholder={placeholder}
             {...field}
             className=" shad-input border-0"
            />
           
        </div>
      )  
      case FormFieldType.PHONEـINPUT:
        return(
          <PhoneInput
            defaultCountry="US"
            placeholder={placeholder}
            international
            withCountryCallingCode
            value={field.value as E164Number | undefined}
            onChange={field.onChange}
            className=" input-phone shad-input p-2 border-0 rounded-lg  border-dark-500 bg-dark-400"
          />
        )
        case FormFieldType.DATEـPICKER:
  return (
    <div className="flex items-center rounded-md border border-dark-500 bg-dark-400">
      <Image
        src="/assets/images/calender.png"
        height={24}
        width={24}
        alt="calendar"
        className="ml-2 "
      />
      <DatePicker
        selected={field.value}
        onChange={(date: Date | null) => field.onChange(date)}
        dateFormat={dateFormat ?? "MM/dd/yyyy"}
        showTimeSelect={showTimeSelect ?? false}
        wrapperClassName=" date-picker"
        className="w-full bg-transparent border-0 outline-none shadow-none px-2 h-11"
        timeInputLabel="Time:"
      />
    </div>
  )

  case FormFieldType.SELECT:
    return(
      
    <Select onValueChange={field.onChange} value={field.value}>
      <SelectTrigger className="w-full shad-select-trigger">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="shad-select-content">{props.children}</SelectContent>
    </Select>
      
    )
  
  case FormFieldType.SKELETON:
    return(
      renderSkeleton ? renderSkeleton(field)
      :null
    )

    case FormFieldType.TEXTAREA:
      return(
        <Textarea 
          placeholder={placeholder}
          {...field}
          className=" shad-textArea"
          disabled={props.disabled}
        />
      )
      case FormFieldType.CHECKBOX:
        return(
          <div className="flex items-center gap-4">
            <Checkbox 
             id={props.name}
             checked={field.value}
             onCheckedChange={field.onChange}
            />
            <label htmlFor={props.name} className="checkbox-label">
              {props.label}
            </label>
          </div>
        )

    default:
      break;
  }
}

const CustomFormField = <T extends FieldValues >(props: CustomProps<T>) => {
  const { control, fieldType, name, label, placeholder} =props
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field className="flex-1">
          {fieldType!== FormFieldType.CHECKBOX && label && (
            <FieldLabel>{label}</FieldLabel>
          )}

          <RenderField field={field} props={props} />

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

        </Field>
      )}
    />
  )
}

export default CustomFormField