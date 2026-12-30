import Image from "next/image";
import BG from "../../../public/BG.png";
import PlayerIntro from "@/components/PlayerIntro";
import PlayerRegistrationForm from "@/components/PlayerRegistrationForm";
    
export default function PlayerRegistration() {
  return (
    <div className="relative min-h-screen isolate w-full text-white ">
      <Image
        src={BG}
        fill
        priority
        alt=""
        className="-z-20 object-cover object-top"
      />

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-4 pt-[120px] pb-12 sm:gap-10 sm:px-6 sm:pt-[140px] lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-12 lg:px-8 xl:grid-cols-[460px_minmax(0,1fr)] xl:gap-[60px] xl:px-0 xl:pt-[180px] xl:pb-16">
        <section>
          <PlayerIntro />
        </section>

        <section>
          <PlayerRegistrationForm />
        </section>

      </div>
    </div>
  );
}
