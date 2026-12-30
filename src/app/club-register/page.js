import Image from "next/image";
import ClubIntro from "@/components/ClubIntro";
import ClubRegistrationForm from "@/components/ClubRegistrationForm";
import RegistrationSteps from "@/components/RegistrationSteps";
import BG from "../../../public/BG.png";

export default function ClubRegistration() {
  return (
    <div className="relative isolate min-h-screen w-full text-white">
      <Image
        src={BG}
        alt=""
        fill
        priority
        className="-z-20 object-cover object-top"
      />
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-4 pt-[120px] pb-12 sm:gap-10 sm:px-6 sm:pt-[140px] lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-12 lg:px-8 xl:grid-cols-[460px_minmax(0,1fr)] xl:gap-[60px] xl:px-0 xl:pt-[180px] xl:pb-16">
        <section className="flex flex-col gap-8 lg:gap-10">
          <ClubIntro />
          <RegistrationSteps />
        </section>

        <section>
          <ClubRegistrationForm />
        </section>
      </div>
    </div>
  );
}
