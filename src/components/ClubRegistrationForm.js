import InputField from "./auth/InputField";

export default function ClubRegistrationForm() {
  return (
    <form className="flex flex-col w-full gap-5 sm:gap-[25px] rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] p-5 sm:p-8 lg:p-[40px] border border-[#1B2824]/70 bg-[#101715]/40 backdrop-blur-[14px]">
      {/* Club Details */}
      <section className="flex flex-col gap-[20px]">
        {/* Section Heading */}
        <div className="flex flex-row w-full items-center gap-[15px]">
          <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#FDD426] font-inter text-[16px] font-semibold text-[#11291E]">
            1
          </span>

          {/* Heading */}
          <h2 className="font-barlow text-2xl sm:text-[28px] lg:text-[30px] font-semibold leading-[98%] text-[#F4F6F1]">
            Club details
          </h2>
        </div>
        {/* First row of fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
          {/* Club Name */}
          <InputField
            id="clubName"
            name="clubName"
            label="Club Name"
            type="text"
            variant="registration"
          />

          {/* Number of Tables */}
          <div className="flex w-full flex-col gap-[10px]">
            <label
              htmlFor="tableCount"
              className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
            >
              Number of Tables
            </label>

            <select
              id="tableCount"
              name="tableCount"
              defaultValue="4"
              className="h-[50px] w-full appearance-none rounded-[10px] bg-white/5 px-[20px] py-[14px] font-inter text-[14px] text-white"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
          {/* City */}
          <InputField id="city" name="city" label="City" type="text"  variant="registration" />

          {/* State */}
          <InputField id="state" name="state" label="State" type="text"  variant="registration"/>
        </div>
        {/* Full Address */}
        <InputField
          id="address"
          name="address"
          label="Full Address"
          type="text"
          placeholder="Street, area, PIN"
          variant="registration"
        />

        {/* Club Website */}
        <InputField
          id="website"
          name="website"
          label="Your Club Website"
          type="url"
          placeholder="Paste website link"
          variant="registration"
        />
      </section>

      <hr className="border-white/10" />

      {/* Owner Contact */}
      <section className="flex flex-col gap-[25px]">
        <div className="flex flex-row w-full items-center gap-[15px]">
          <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center bg-[#FDD426] rounded-full font-inter text-[16px] font-semibold text-[#11291E]">
            2
          </span>
          <h2 className="font-barlow text-2xl sm:text-[28px] lg:text-[30px] font-semibold leading-[98%] text-[#F4F6F1]">
            Owner Contact
          </h2>
        </div>
        <InputField
          id="ownerName"
          name="ownerName"
          label="Your Full Name"
          placeholder="Name"
          type="text"
          variant="registration"
        />

        <InputField
          id="mobileNumber"
          name="mobileNumber"
          label="Mobile Number"
          placeholder="Number"
          type="tel"
          variant="registration"
        />

        <InputField
          id="ownerEmail"
          name="ownerEmail"
          label="Email"
          placeholder="Email"
          type="email"
          variant="registration"
        />
      </section>
      {/* Terms and Submit */}
      <div className="flex flex-col gap-5 sm:gap-[25px]">
        {/* Terms Checkbox */}
        <label htmlFor="terms" className="flex items-start gap-3 sm:gap-[15px]">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            required
            className="mt-[3px] h-[22px] w-[22px] shrink-0 accent-[#36D978]"
          />

          <span className="min-w-0 flex-1 font-inter text-[14px] font-medium leading-[22px] text-white/80">
            I agree to the CueRank Terms and Privacy Policy, and confirm I am
            authorised to register this club.
          </span>
        </label>
        {/* Submit Button */}
        <button
          type="submit"
          className="flex h-[50px] sm:h-[55px] w-full items-center justify-center gap-[12px] rounded-[60px] border border-[#55E489] bg-gradient-to-r from-[#55E489] to-[#00A03B] px-5 sm:px-[30px] py-[14px] font-inter text-[16px] font-semibold text-[#092318]"
        >
          Submit for Approval
        </button>
        {/* Helper Text */}
        <p className="mx-auto w-full max-w-[461px] text-center font-inter text-[12px] font-normal leading-[22px] text-white/60">
          The CueRank team reviews every club before it goes live. You can edit
          your club page after approval.
        </p>
      </div>
    </form>
  );
}
