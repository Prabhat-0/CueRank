import InputField from "./auth/InputField";
import Link from "next/link";

export default function PlayerRegistrationForm() {
  return (
    <form className="flex flex-col w-full gap-5 sm:gap-[25px] rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-[#1B2824]/70 bg-[#101715]/40 p-5 sm:p-8 lg:p-[40px] backdrop-blur-[14px]">
      <h2 className="font-barlow text-xl sm:text-[24px] font-semibold leading-[1.2] text-[#F4F6F1]">
        Player Details
      </h2>

      {/* First Name and Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
        <InputField
          id="firstName"
          name="firstName"
          label="First Name"
          placeholder="Name"
          type="text"
          variant="registration"
        />

        <InputField
          id="lastName"
          name="lastName"
          label="Last Name"
          placeholder="Name"
          type="text"
          variant="registration"
        />
      </div>

      {/* Mobile Number and Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
        <InputField
          id="mobileNumber"
          name="mobileNumber"
          label="Mobile Number"
          placeholder="Number"
          type="tel"
          variant="registration"
        />

        <InputField
          id="email"
          name="email"
          label="Email"
          placeholder="Email"
          type="email"
          variant="registration"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
        <InputField
          id="city"
          name="city"
          label="city"
          placeholder="city"
          type="text"
          variant="registration"
        />
        <InputField
          id="state"
          name="state"
          label="state"
          placeholder="state"
          type="text"
          variant="registration"
        />
      </div>
      <InputField
        id="address"
        name="address"
        label="full-address"
        placeholder="Street area PIN"
        type="text"
        variant="registration"
      />
      <InputField
        id="password"
        name="password"
        label="password"
        placeholder="Enter Password"
        type="password"
        variant="registration"
      />
      <InputField
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm Password"
        type="password"
        variant="registration"
      />
      {/* Terms and Conditions */}
      <label htmlFor="terms" className="flex items-start gap-3 sm:gap-[15px]">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          required
          className="mt-[3px] h-[22px] w-[22px] shrink-0 accent-[#36D978]"
        />

        <span className="min-w-0 flex-1 font-inter text-[14px] font-medium leading-[22px] text-white/80">
          I agree to the CueRank Terms and Privacy Policy.
        </span>
      </label>
      <button
        type="submit"
        className="flex h-[50px] sm:h-[55px] w-full items-center justify-center gap-[12px] rounded-[60px] border border-[#55E489] bg-gradient-to-r from-[#55E489] to-[#00A03B] px-5 sm:px-[30px] py-[14px] font-inter text-[16px] font-semibold text-[#092318]"
      >
        Create Account
      </button>
      <hr className="border-white/10" />
      <div className="flex flex-wrap items-center justify-center gap-x-[8px] gap-y-2 text-center">
        <p className="font-inter text-sm sm:text-[16px] font-semibold leading-[100%] text-white/70">
          Already have an account?{" "}
          <Link
            href="/login"
            className=" ml-[6px] font-inter text-sm sm:text-[16px] font-semibold text-[#55E489] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </form>
  );
}
