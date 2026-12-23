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
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 px-5 pt-[180px] pb-16 lg:grid-cols-[460px_minmax(0,1fr)] lg:gap-[60px] lg:px-0">
        <section>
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
