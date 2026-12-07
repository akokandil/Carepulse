import { DataTable } from '@/components/table/DataTable'
import StatCard from '@/components/StatCard'
import { getRecentAppointmentList } from '@/lib/actions/appointment.actions'
import Image from 'next/image'
import Link from 'next/link'
import React, { Suspense } from 'react'
import { columns } from '@/components/table/columns'

const AdminContent = async () => {
  const appointments = await getRecentAppointmentList()

  return (
    <>
      <section className='admin-stat'>
        <StatCard
          type="appointments"
          count={appointments?.scheduledCount ?? 0}
          label="Scheduled appointments"
          icon="/assets/images/schedule.png"
        />
        <StatCard
          type="pending"
          count={appointments?.pendingCount ?? 0}
          label="Pending appointments"
          icon="/assets/images/pending.png"
        />
        <StatCard
          type="cancelled"
          count={appointments?.cancelledCount ?? 0}
          label="Cancelled appointments"
          icon="/assets/images/cancelled.png"
        />
      </section>

      <DataTable columns={columns} data={appointments?.documents ?? []} />
    </>
  )
}

const Admin = () => {
  return (
    <div className='mx-auto flex flex-col max-w-7xl space-y-14'>
      <header className='admin-header'>
        <Link href="/" className='cursor-pointer'>
          <Image
            src="/assets/images/carepulse.png"
            alt='logo'
            width={162}
            height={32}
            className='h-8 w-fit'
          />
        </Link>
      </header>

      <main className='admin-main'>
        <section className='w-full space-y-4'>
          <h1 className='header'>Welcome👋</h1>
          <p className='text-dark-700'>Start the day with managing new appointments</p>
        </section>

        <Suspense fallback={<p>Loading...</p>}>
          <AdminContent />
        </Suspense>
      </main>
    </div>
  )
}

export default Admin