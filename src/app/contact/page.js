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
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-[190px] pb-[120px]  lg:px-0">
        <div className="flex flex-col w-full max-w-[1029px] gap-[20px]">
          <p className="font-inter text-[18px] font-medium tracking-[6px] text-[#DBC28B]">
            CONTACT TO US
          </p>
          <h1 className="font-barlow text-[90px] font-semibold leading-[110px] text-[#F4F6F1]">
            WE'RE HERE TO <span className="text-[#FAC738]">HELP</span>
          </h1>

          <p className="font-inter text-[22px] leading-[1.65] text-[#A9B8B0]">
            Questions about a tournament, a payment or your club? Message us and
            we will sort it out.
          </p>
        </div>
     
      <div className="mt-[40px] grid w-full grid-cols-1 gap-[60px] lg:grid-cols-[460px_minmax(0,1fr)]">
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
