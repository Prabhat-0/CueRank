import Image from "next/image";

export const metadata = {
  title: "Log in | CueRank",
};

export default function LoginPage() {
  return (
    <section className="relative flex min-h-[1000px] w-full items-center justify-center overflow-hidden px-4">

      {/* Background image */}
      <Image
        src="/highestBreakBG.png"
        alt=""
        fill
        priority
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Login card */}
      <div className="relative z-10 flex w-full max-w-[550px] flex-col gap-[30px] rounded-[40px] border border-[#1B2824]/70 bg-[#101715]/40 p-[40px] backdrop-blur-[14px]">

        {/* Heading */}
        <h1 className="font-barlow text-[30px] font-semibold leading-[98%] text-[#F4F6F1]">
          Welcome to CueRank
        </h1>

        {/* Description */}
        <p className="w-full max-w-[397px] font-inter text-[16px] font-normal leading-[100%] tracking-[-0.48px] text-[#A9B8B0]">
          A code will be sent to your email to help reset password
        </p>

        {/* Email / Number field */}
        <div className="flex w-full flex-col gap-[10px]">

          <label
            htmlFor="email"
            className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
          >
            Email/Number
          </label>

          <div className="flex h-[52px] w-full items-center gap-[12px] rounded-[10px] bg-white/5 px-[20px] py-[14px]">

            <input
              type="text"
              id="email"
              name="email"
              autoComplete="username"
              className="w-full bg-transparent font-inter text-[14px] text-white outline-none"
            />

          </div>
        </div>

        {/* Password and Forgot Password */}
        <div className="flex w-full flex-col gap-[20px]">

          {/* Password field */}
          <div className="flex w-full flex-col gap-[10px]">

            <label
              htmlFor="password"
              className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
            >
              Password
            </label>

            <div className="flex h-[52px] w-full items-center gap-[12px] rounded-[10px] bg-white/5 px-[20px] py-[14px]">

              <input
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                className="w-full bg-transparent font-inter text-[14px] text-white outline-none"
              />

            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <a
              href="#"
              className="font-inter text-sm text-white/80"
            >
              Forgot Password?
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}