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

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-10 mx-auto px-5 pt-[180px] pb-16 lg:grid-cols-[460px_minmax(0,1fr)] lg:gap-[60px] lg:px-0 ">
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
