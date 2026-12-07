import RegisterForm from '@/components/Forms/RegisterForm'
import { getUser } from '@/lib/actions/patient.actions'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


export const instant = false
const Register = async ({ params }: { params: Promise<{ userId: string }> }) => {
  const { userId } = await params
  const user = await getUser(userId)

  return (
      <div className="flex h-screen max-h-screen">
          <section className="flex-1 overflow-y-auto px-[5%] py-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className=" mx-auto flex w-full max-w-[860px] flex-col ">
                  <Image
                      src="/assets/images/carepulse.png"
                      height={1000}
                      width={1000}
                      alt="logo"
                      className="mb-12 h-10 w-fit"
                  />

                  <RegisterForm user={user}/>

                  
                    <p className="mt-12 justify-items-end text-dark-600 xl:text-center">
                          © 2026 CarePulse
                    </p>
                      
                </div>

              
          </section>

          <Image
              src="/assets/images/register.png"
              height={1000}
              width={1000}
              alt="logo"
              className="hidden  w-[390px] object-cover md:block"
          />
      </div>
    
  )
}

export default Register