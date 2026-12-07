import PatientForm from "@/components/Forms/PatientForm";
import PasskeyModal from "@/components/PasskeyModal";
import Image from "next/image";
import Link from "next/link";




export default async function Home(
  {searchParams,}: {
  searchParams: Promise<{ admin?: string }>
}) {
  const { admin } = await searchParams
  const isAdmin = admin === "true"
  return (
    <div className="flex h-screen max-h-screen remove-scrollbar">

      {isAdmin && <PasskeyModal/>}


      <section className="remove-scrollbar container my-auto">
        <div className=" sub-container max-w-[496px] ">
          <Image 
          src="/assets/images/carepulse.png" 
          height={1000}
          width={1000}
          alt="logo"
          className="mb-12 h-10 w-fit"
          />

          <PatientForm />

          <div className="text-14-regular mt-20 flex justify-between ">
            <p className=" justify-items-end text-dark-600 xl:text-left">
              © 2026 CarePulse
            </p>
              <Link href="/?admin=true" className="text-green-500 mr-15">
                Admin
              </Link>
          </div>
          
        </div>
      </section>

      <Image 
       src="/assets/images/Illustration.png"
       height={1000}
       width={1000}
       alt="logo"
       className="side-img max-w-[50%]"
      />
    </div>
  );
}
