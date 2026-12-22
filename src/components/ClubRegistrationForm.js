import InputField from "@/components/auth/InputField";

export default function ClubRegistrationForm() {
  return (
    <form className="flex flex-col w-full rounded-[40px] border p-[40px] gap-[25px] bg-[#101715]/40 border-[#1B2824]/70 backdrop-blur-[14px]">
      {/* Club Details */}
      <section>
        {/* Section Heading */}
        <div className="flex items-center gap-[12px]">
          {/* Number Circle */}
          <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#F6D323] font-inter text-[16px] font-semibold text-[#11291E]">
            1
          </span>

          {/* Heading */}
          <h2 className="font-barlow text-[24px] font-semibold leading-tight text-[#E0EAE5]">
            Club details
          </h2>
        </div>

        {/* Club fields will go here */}
      </section>

      <hr className="border-white/10" />
      <section>
        <h2>Owner Contact</h2>

        {/* Owner fields will go here */}
      </section>

      <div></div>
    </form>
  );
}
