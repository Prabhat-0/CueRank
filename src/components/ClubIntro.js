export default function ClubIntro() {
  return (
    <div className="flex w-full lg:max-w-[460px] flex-col gap-6 sm:gap-8 lg:gap-[51px]">
      {/* Heading Group */}
      <div className="flex flex-col gap-[18px]">
        <p className="font-inter text-xs sm:text-sm lg:text-[17px] font-medium tracking-[4px] lg:tracking-[6px] text-[#DCCB8D]">
          FOR  SNOOKER  CLUBS
        </p>

        <h1 className="flex flex-col font-barlow text-5xl sm:text-6xl lg:text-[72px] xl:text-[89px] font-bold leading-[1.05]">
          <span className="text-[#F4F6F1]">REGISTER</span>

          <span className="text-[#F6C744]">YOUR CLUB</span>
        </h1>
      </div>

      {/* Details Group */}
      <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[24px]">
        <p className="font-inter text-base sm:text-lg lg:text-[20px] leading-[1.55] text-[#A9B8B0]">
          Put your tournaments online. Players join and pay from their phones,
          and fixtures and rankings run themselves.
        </p>

        <ul className="flex list-none flex-col gap-2 font-inter text-sm sm:text-base lg:text-[20px] font-medium leading-[1.6] tracking-normal text-[#E0EAE5]">
          <li className="flex items-start gap-3">
            <span className="w-5 shrink-0 text-[#55E489]">✓</span>
            <span>Your own club page at yourclub.cuerank.in</span>
          </li>

          <li className="flex items-start gap-3">
            <span className="w-5 shrink-0 text-[#55E489]">✓</span>
            <span>Collect tournament entry fees online</span>
          </li>

          <li className="flex items-start gap-3">
            <span className="w-5 shrink-0 text-[#55E489]">✓</span>
            <span>Fixtures and brackets generated for you</span>
          </li>

          <li className="flex items-start gap-3">
            <span className="w-5 shrink-0 text-[#55E489]">✓</span>
            <span>Club rankings updated after every result</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
