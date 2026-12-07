import AppointmentForm from "@/components/Forms/AppointmentForm";
import { getPatient } from "@/lib/actions/patient.actions";
import Image from "next/image";

export const instant = false


export default async function NewAppointment({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = await params
  const patient = await getPatient(userId)

  if (!patient?.$id) {
    return (
      <div className="flex h-screen items-center justify-center px-6">
        <p className="text-dark-700">
          We could not find this patient. Finish registration first, then book an appointment.
        </p>
      </div>
    )
  }

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className=" sub-container max-w-[860px] flex-1 justify-between">
          <Image 
          src="/assets/images/carepulse.png" 
          height={1000}
          width={1000}
          alt="logo"
          className="mb-12 h-10 w-fit"
          />

          <AppointmentForm 
           type ="create"
           userId={userId}
           patientId={patient.$id}
          />

            <p className=" justify-items-end text-dark-600 mt-10">
              © 2026 CarePulse
            </p>
                     
        </div>
      </section>

      <Image 
       src="/assets/images/appointment.png"
       height={1000}
       width={1000}
       alt="logo"
       className="side-img max-w-[390px] bg-bottom"
      />
    </div>
  );
}

