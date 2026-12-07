
import { Button } from '@/components/ui/button';
import { Doctors } from '@/constants';
import { getAppointment } from '@/lib/actions/appointment.actions';
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'



const Success = async ({ params, searchParams}:
  {
    params: Promise<{ userId: string }>
    searchParams: Promise<{ appointmentId?: string }>
  }
) => {

  const { userId } = await params
  const { appointmentId } = await searchParams

  const appointment = appointmentId ? await getAppointment(appointmentId) : null

  const doctor = appointment
    ? Doctors.find((doc) => doc.name === appointment.primaryPhysician)
    : undefined


  return (
    <div className='flex min-h-screen items-center justify-center px-[5%] py-10'>
        <div className=' flex w-full max-w-[600px] flex-col items-center gap-8'>
            <Link href='/'>
            <Image
            src="/assets/images/carepulse.png"
            width={1000}
            height={1000}
            alt='logo'
            className='h-10 w-fit m-auto'
            
            />
            </Link>

        <section className='flex flex-col items-center gap-4 text-center'>
          <Image
            src='/assets/images/success.png'
            width={150}
            height={150}
            alt='success'
          />

          <h2 className='max-w-[600px] text-3xl font-bold '>
            Your <span className='text-green-500'>appointment request</span> has been successfully submitted
          </h2>
          <p>We will be in touch shortly to confirm.</p>
        </section>

            <section className=' flex w-full flex-col gap-3 border-y border-dark-500 py-6 md:flex-row md:justify-center md:gap-6 items-center'>
              <p>Appointment details:</p>
              <div className='flex items-center gap-2'>
                {doctor &&(
                <Image
                  src={doctor?.image!}
                  alt='doctor'
                  width={100}
                  height={100}
                  className='size-6 rounded-full'
                />
                )}
                <p className=' whitespace-nowrap'>Dr.{doctor?.name}</p>
              </div>
              <div className='flex items-center gap-2 ml-5'>
                <Image
                   src="/assets/images/calender.png"
                   width={14}
                   height={14}
                   alt='calender'
                />
                <p className="whitespace-nowrap  ">
                  Date: {appointment?.schedule
                    ? new Date(appointment.schedule).toLocaleString()
                    : "Not available"}
                </p>
              </div>
            </section>

        <Link
          href={`/patients/${userId}/new-appointment`}
          className="inline-flex h-10 w-full items-center justify-center rounded-md bg-green-600 px-6 text-white hover:bg-green-700">
          New Appointment
        </Link>
            <p className="text-sm text-dark-600"> © 2026 CarePulse</p>
        </div>
    </div>
  )
}

export default Success