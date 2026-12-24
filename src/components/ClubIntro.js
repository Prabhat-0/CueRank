export default function ClubIntro() {
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-[51px]">
      {/* Heading Group */}
      <div className="flex flex-col gap-[18px]">
        <p className="font-inter text-[17px] font-medium tracking-[6px] text-[#DCCB8D]">
          FOR  SNOOKER  CLUBS
        </p>

        <h1 className="flex flex-col font-barlow text-[89px] font-bold leading-[1.05]">
          <span className="text-[#F4F6F1]">REGISTER</span>

          <span className="text-[#F6C744]">YOUR CLUB</span>
        </h1>
      </div>

      {/* Details Group */}
      <div className="flex flex-col gap-[24px]">
        <p className="font-inter text-[20px] leading-[1.55] text-[#A9B8B0]">
          Put your tournaments online. Players join and pay from their phones,
          and fixtures and rankings run themselves.
        </p>

        <ul className="flex list-none flex-col font-inter text-[20px] font-medium leading-[180%] tracking-normal text-[#E0EAE5]">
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
