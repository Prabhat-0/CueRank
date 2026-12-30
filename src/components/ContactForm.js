import InputField from "./auth/InputField";

export default function ContactForm() {
  return (
    <form className="flex w-full flex-col gap-5 sm:gap-[25px] rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-[#1B2824]/70 bg-[#101715]/40 p-5 sm:p-8 lg:p-[40px] backdrop-blur-[14px]">
      <div className="flex flex-col gap-[10px]">
        <h2 className="font-barlow text-2xl sm:text-[28px] lg:text-[30px] font-semibold text-[#F4F6F1]">
          Send us a message
        </h2>
        <p className="font-inter text-sm sm:text-base lg:text-[18px] text-[#A9B8B0]">
          Tell us what you need and we will get back to you.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
        <InputField
          id="name"
          name="name"
          label="Your Name"
          placeholder="Full name"
          type="text"
          variant="registration"
        />

        {/* Mobile Number */}
        <InputField
          id="mobileNumber"
          name="mobileNumber"
          label="Mobile Number"
          placeholder="+91 987 654 3210"
          type="tel"
          variant="registration"
        />
      </div>
      {/* Email */}
      <InputField
        id="email"
        name="email"
        label="Email"
        placeholder="email"
        type="email"
        variant="registration"
      />
      {/* What Is This About? */}
      <div className="flex w-full flex-col gap-[10px]">
        <label
          htmlFor="subject"
          className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
        >
          What Is This About?
        </label>

        <select
          id="subject"
          name="subject"
          defaultValue=""
          className="h-[50px] w-full rounded-[10px] bg-white/5 px-[20px] py-[14px] font-inter text-[14px] text-white/60"
        >
          <option value="" disabled>
            Select option
          </option>
          <option value="tournament">Tournament</option>
          <option value="payment">Payment</option>
          <option value="club">Club</option>
          <option value="account">Account</option>
          <option value="other">Other</option>
        </select>
      </div>
      {/* Message */}
      <div className="flex w-full flex-col gap-[10px]">
        <label
          htmlFor="message"
          className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
        >
          Message
        </label>

        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Write your message..."
          className="min-h-[140px] w-full resize-y rounded-[10px] bg-white/5 px-[20px] py-[14px] font-inter text-[14px] text-white placeholder:text-white/40"
        />
      </div>
      {/* Send Message Button */}
      <button
        type="submit"
        className="flex h-[50px] w-full items-center justify-center gap-[12px] rounded-[60px] border border-[#55E489] bg-gradient-to-r from-[#55E489] to-[#00A03B] px-5 sm:px-[30px] py-[14px] font-inter text-[16px] font-semibold text-[#092318]"
      >
        Send Message
      </button>
      <p className="font-inter text-center text-[12px] text-[#FFFFFF99]">
        We use your details only to reply your message.
      </p>
    </form>
  );
}
