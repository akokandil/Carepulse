"use server"
import { Resend } from "resend"
import { InputFile } from "node-appwrite/file";
import { APPOINTMENT_COLLECTION_ID, BUCKET_ID, DATABASE_ID, databases, ENDPOINT,  PATIENT_COLLECTION_ID, PROJECT_ID, storage } from "../appwrite.config";
import { ID, Query } from "node-appwrite";
import { formatDateTime, parseStringify } from "../utils";
import { Appointment } from '@/types/appwrite.types';
import { CreateAppointmentParams, UpdateAppointmentParams } from "@/types";
import { revalidatePath } from 'next/cache';

export const CreateAppointment = async (appointment:CreateAppointmentParams) =>{
        try {
            // console.log("2. IDs:", DATABASE_ID, APPOINTMENT_COLLECTION_ID)

            const newAppointment = await databases.createDocument(
                DATABASE_ID!,
                APPOINTMENT_COLLECTION_ID!,
                ID.unique(),
                appointment
            )

            // console.log("3. created:", newAppointment.$id)

            return parseStringify(newAppointment);
              } catch (error) {
               console.log(error);
               throw error;
              }

    }


    export const getAppointment = async (appointmentId:string) =>{
        try {
            const appointment = await databases.getDocument(
                DATABASE_ID!,
                APPOINTMENT_COLLECTION_ID!,
                appointmentId,
            )

            return parseStringify(appointment);
        } catch (error) {
            console.log(error);
        }
    }

    export const getRecentAppointmentList = async () => {
  try {
    
    const appointments = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      [Query.orderDesc('$createdAt')]
    );

    const patientIds = [
      ...new Set(appointments.documents.map((d: any) => d.patient)),
    ] as string[];

    const patients = patientIds.length
      ? await databases.listDocuments(
          DATABASE_ID!,
          PATIENT_COLLECTION_ID!,
          [Query.equal('$id', patientIds)]
        )
      : { documents: [] };

    const patientMap = new Map(
      patients.documents.map((p: any) => [p.$id, p])
    );

    const documents = appointments.documents.map((d: any) => ({
      ...d,
      patient: patientMap.get(d.patient) ?? d.patient,
    }));

    
    const initialCounts = {
      scheduledCount: 0,
      pendingCount: 0,
      cancelledCount: 0,
    };

    const counts = (appointments.documents as unknown as Appointment[]).reduce(
      (acc, appointment) => {
        if (appointment.status === 'scheduled') {
          acc.scheduledCount += 1;
        } else if (appointment.status === 'pending') {
          acc.pendingCount += 1;
        } else if (appointment.status === 'cancelled') {
          acc.cancelledCount += 1;
        }
        return acc;
      },
      initialCounts
    );

    const data = {
      totalCounts: appointments.total,
      ...counts,
      documents,
    };

    return parseStringify(data);
  } catch (error) {
    console.log(error);
  }
};
const resend = new Resend(process.env.RESEND_API_KEY)

export const updateAppointment = async ({
  appointmentId,
  appointment,
  type,
}: UpdateAppointmentParams) => {
  try {
    const updatedAppointment = await databases.updateDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      appointmentId,
      appointment
    )

    if (!updatedAppointment) {
      throw new Error("Appointment not found")
    }

    

    // الـ patient هنا object فيه الإيميل جاهز
    const patientEmail = (updatedAppointment.patient as any)?.email

    

    const message =
      type === "schedule"
        ? `Your appointment has been scheduled for ${formatDateTime(appointment.schedule!).dateTime} with Dr. ${appointment.primaryPhysician}.`
        : `We regret to inform you that your appointment has been cancelled. Reason: ${appointment.cancellationReason}`

    if (patientEmail) {
      await sendEmailNotification(
        patientEmail,
        type === "schedule" ? "Your appointment is confirmed" : "Your appointment was cancelled",
        `<h2>CarePulse</h2><p>${message}</p>`
      )
    } else {
      console.log("No patient email found")
    }

    revalidatePath("/admin")
    return parseStringify(updatedAppointment)
  } catch (error) {
    console.log(error)
  }
}



export const sendEmailNotification = async (
  to: string,
  subject: string,
  html: string
) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "CarePulse <onboarding@resend.dev>",
      to,
      subject,
      html,
    })

    if (error) {
      console.log("Resend error:", error)
      return
    }

    console.log("Email sent:", data)
    return data
  } catch (error) {
    console.log(error)
  }
}
    
