import Image from "next/image";
import Link from "next/link";
import InputField from "@/components/auth/InputField";

export const metadata = {
  title: "Forgot Password | CueRank",
};
export default function ForgotPasswordPage() {
  return (
<section className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-4 pt-28 pb-12 sm:pt-32 xl:pt-40 xl:pb-16">      <Image src="/loginbg.png" alt="" fill priority className="object-cover" />

      <div className="relative z-10 flex w-full max-w-[570px] flex-col gap-[25px] rounded-[40px] border border-[#1B2824]/70 bg-[#101715]/40 p-6 sm:p-8 md:p-10 backdrop-blur-[14px]">
        <div className="flex flex-col items-center gap-[15px]">
          <h1 className="text-center font-barlow text-[24px] sm:text-[28px] md:text-[30px] font-semibold leading-[110%] text-[#F4F6F1]">
            Forgot your password?
          </h1>
          <p className="mx-auto w-full  text-center font-inter text-[14px] sm:text-[15px] md:text-[16px] leading-[140%] font-normal  text-[#A9B8B0]">
            A code will be sent to you email to help reset password
          </p>
        </div>
        <form className="flex flex-col w-full gap-6 md:gap-[30px]">
          <InputField
            id="email"
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
          />
          {/* Reset Password Button */}
          <button
            type="submit"
            className="flex h-[52px] w-full items-center justify-center gap-[12px] rounded-[40px] border border-[#55E489] bg-linear-to-r from-[#55E489] to-[#00A03B] px-5 sm:px-[30px] py-[14px] font-inter text-[16px] font-semibold leading-[100%] text-[#11291E]"
          >
            Reset Password
          </button>
          <hr className="h-px w-full border-0 bg-white/10" />
          <div className="flex items-center justify-center">
            <Link
              href="/login"
              className="font-inter text-[16px] font-semibold leading-[100%] text-[#55E489] hover:underline"
            >
                
             ← Back to login
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
