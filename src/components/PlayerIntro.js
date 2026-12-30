export default function PlayerIntro() {
  return (
    <div className="flex flex-col w-full lg:max-w-[460px] gap-6 sm:gap-8 lg:gap-[51px]">
      <div className="flex flex-col gap-[18px]">
        <p className="font-inter text-xs sm:text-sm lg:text-[17px] font-medium tracking-[4px] lg:tracking-[6px] text-[#DCCB8D]">
          FOR SNOOKER PLAYERS
        </p>
        <h1 className="flex flex-col font-barlow text-5xl sm:text-6xl lg:text-[72px] xl:text-[89px] font-bold leading-[1.05]">
          <span className="text-[#F4F6F1]">YOUR GAME</span>
          <span className="text-[#F6C744]">YOUR LEGACY</span>
        </h1>
      </div>
      <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[24px]">
        <p className="font-inter text-base sm:text-lg lg:text-[20px] leading-[1.55] text-[#A9B8B0]">
          Join a growing community of players, compete in tournaments, and make
          every frame count.
        </p>

        <ul className="flex flex-col gap-2 font-inter text-sm sm:text-base lg:text-[18px] leading-[1.5] text-[#F4F6F1]">
          <li className="flex items-start gap-[12px]">
            <span className="w-4 shrink-0 text-[#55E489]" aria-hidden="true">
              ✓
            </span>
            <span>Your own club page at yourclub.cuerank.in</span>
          </li>

          <li className="flex items-start gap-[12px]">
            <span className="w-4 shrink-0 text-[#55E489]" aria-hidden="true">
              ✓
            </span>
            <span>Collect tournament entry fees online</span>
          </li>

          <li className="flex items-start gap-[12px]">
            <span className="w-4 shrink-0 text-[#55E489]" aria-hidden="true">
              ✓
            </span>
            <span>Fixtures and brackets generated for you</span>
          </li>

          <li className="flex items-start gap-[12px]">
            <span className="w-4 shrink-0 text-[#55E489]" aria-hidden="true">
              ✓
            </span>
            <span>Club rankings updated after every result</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
