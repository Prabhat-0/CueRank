import Image from "next/image";
import Link from "next/link";
import InputField from "@/components/auth/InputField";
export const metadata = {
  title: "Log in | CueRank",
};

export default function LoginPage() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center overflow-hidden px-4 pt-[120px] pb-12 sm:pt-[140px] xl:pt-[170px] xl:pb-16">
      {/* Background image */}
      <Image src="/loginbg.png" alt="" fill priority className="object-cover" />

      {/* Dark overlay */}
      {/* <div className="absolute inset-0 bg-black/50"></div> */}

      {/* Login card */}
      <div className="relative z-10 my-auto flex w-full max-w-[550px] flex-col gap-6 md:gap-[30px] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] border border-[#1B2824]/70 bg-[#101715]/40 p-6 sm:p-8 md:p-10 backdrop-blur-[14px]">
        {/* Heading */}
        <h1 className=" text-center font-barlow text-[24px] sm:text-[28px] md:text-[30px] font-semibold leading-[110%] text-[#F4F6F1]">
          Welcome to CueRank
        </h1>

        {/* Description */}
        <p className="mx-auto text-center w-full max-w-[397px] font-inter text-[14px] sm:text-[15px] md:text-[16px]  font-normal leading-[140%] tracking-[-0.48px] text-[#A9B8B0]">
          A code will be sent to your email to help reset password
        </p>
        <form className="flex w-full flex-col gap-6 md:gap-[30px]">
          {/* Email / Number field */}

          <InputField
            id="email"
            name="email"
            label="Email/Number"
            type="text"
            autoComplete="username"
          />

          {/* Password and Forgot Password */}
          <div className="flex w-full flex-col gap-[20px]">
            <InputField
              id="password"
              name="password"
              label="password"
              type="password"
              autoComplete="current-password"
            />

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="inline-block w-fit bg-linear-to-r from-[#55E489] to-[#00A03B] bg-clip-text font-inter text-[16px] font-semibold leading-[125%] tracking-normal text-transparent"
              >
                Forgot Password
              </Link>
            </div>
          </div>
          <button
            type="button"
            className="flex w-full h-[52px] items-center justify-center gap-2 sm:gap-[12px] rounded-[40px] border border-[#55E489] bg-linear-to-r from-[#55E489] to-[#00A03B] px-5 sm:px-[30px] py-[14px] font-inter text-[16px] font-semibold leading-[100%] tracking-normal text-[#11291E]"
          >
            Login
          </button>
        </form>
        <hr className="h-px w-full border-0 bg-white/10" />
        <div className="flex items-center justify-center flex-wrap gap-x-[6px] gap-y-2 text-center">
          <p className="font-inter text-[14px] sm:text-[16px] font-semibold leading-[100%] tracking-normal text-white/70">
            Do not have an account?
          </p>

          <Link
            href="/club-register"
            className="inline-block w-fit font-inter text-[16px] font-semibold leading-[1.25] tracking-normal"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #55E489 0%, #00A03B 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </section>
  );
}
