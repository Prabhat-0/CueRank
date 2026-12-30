
export default function RegistrationSteps() {
  return (
    <div className="flex w-full lg:max-w-[460px] flex-col gap-5 sm:gap-6 lg:gap-[30px] rounded-[16px] sm:rounded-[20px] bg-[#11291E] p-5 sm:p-6 lg:p-[30px] backdrop-blur-[14px]">

      {/* Card Heading */}
      <h2 className="font-barlow text-xl sm:text-2xl font-semibold leading-tight text-[#E0EAE5]">
        What happens next
      </h2>

      {/* Step 1 */}
      <div className="flex items-start gap-4 sm:gap-[20px]">

        {/* Number */}
        <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#F6D323] font-inter text-[16px] font-semibold text-[#11291E]">
          1
        </span>

        {/* Content */}
        <div className="flex flex-col gap-[8px]">
          <h3 className="font-inter text-base sm:text-[18px] font-semibold leading-[1.3] text-[#E0EAE5]">
            Submit this form
          </h3>

          <p className="font-inter text-sm sm:text-[16px] font-normal leading-[1.3] text-[#A9B8B0]">
            Tell us about your club and verify your mobile number.
          </p>
        </div>

      </div>

      {/* Step 2 */}
      <div className="flex items-start gap-4 sm:gap-[20px]">

        <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#008B52] font-inter text-[16px] font-semibold text-white">
          2
        </span>

        <div className="flex flex-col gap-[8px]">
          <h3 className="font-inter text-base sm:text-[18px] font-semibold leading-[1.3] text-[#E0EAE5]">
            CueRank reviews your club
          </h3>

          <p className="font-inter text-sm sm:text-[16px] font-normal leading-[1.3] text-[#A9B8B0]">
            We check the details and let you know by SMS once it is approved.
          </p>
        </div>

      </div>

      {/* Step 3 */}
      <div className="flex items-start gap-4 sm:gap-[20px]">

        <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#EB3691] font-inter text-[16px] font-semibold text-white">
          3
        </span>

        <div className="flex flex-col gap-[8px]">
          <h3 className="font-inter text-base sm:text-[18px] font-semibold leading-[1.3] text-[#E0EAE5]">
            Go live
          </h3>

          <p className="font-inter text-sm sm:text-[16px] font-normal leading-[1.3] text-[#A9B8B0]">
            Set up your club page and publish your first tournament.
          </p>
        </div>

      </div>

    </div>
  );
}
