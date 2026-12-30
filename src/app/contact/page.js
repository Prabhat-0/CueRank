import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="relative isolate w-full min-h-screen text-white">
      <Image
        src="/BG.png"
        alt=""
        fill
        preload
        className="-z-20 object-cover object-top"
      />
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-[120px] pb-16 sm:px-6 sm:pt-[140px] lg:px-8 xl:px-0 xl:pt-[190px] xl:pb-[120px]">
        <div className="flex flex-col w-full max-w-[1029px] gap-4 sm:gap-[20px]">
          <p className="font-inter text-xs sm:text-sm lg:text-[18px] font-medium tracking-[4px] lg:tracking-[6px] text-[#DBC28B]">
            CONTACT TO US
          </p>
          <h1 className="font-barlow text-5xl sm:text-6xl lg:text-[72px] xl:text-[90px] font-semibold leading-[1.08] xl:leading-[110px] text-[#F4F6F1]">
            WE'RE HERE TO <span className="text-[#FAC738]">HELP</span>
          </h1>

          <p className="font-inter text-base sm:text-lg lg:text-[22px] leading-[1.65] text-[#A9B8B0]">
            Questions about a tournament, a payment or your club? Message us and
            we will sort it out.
          </p>
        </div>
     
      <div className="mt-8 sm:mt-[40px] grid w-full grid-cols-1 gap-8 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[460px_minmax(0,1fr)] xl:gap-[60px]">
        {" "}
        <section>
          <ContactInfo />
        </section>
        <section>
          <ContactForm />
        </section>
      </div>
    </div>
     </div>
  );
}
