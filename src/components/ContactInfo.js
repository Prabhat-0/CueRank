import { FaWhatsapp, FaEnvelope,FaPhoneAlt,FaClock } from "react-icons/fa";

export default function ContactInfo() {
  return (
    <div className="flex flex-col w-full lg:max-w-[460px] gap-4 sm:gap-[20px]">
      <div className="flex w-full items-center gap-4 sm:gap-6 lg:gap-[30px] rounded-[16px] sm:rounded-[20px] border border-[#2B3E38]/70 bg-[#11291E] p-5 sm:p-6 lg:p-[30px] backdrop-blur-[14px]">
        <div className="flex h-11 w-11 sm:h-[50px] sm:w-[50px] shrink-0 items-center justify-center rounded-full bg-[#56D062]">
          <FaWhatsapp size={26} color="#FFFFFF" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <p className="font-inter text-sm sm:text-base lg:text-[18px] font-medium leading-[1.1] text-[#E0EAE5]/80">
            WhatsApp
          </p>
          <p className="break-words font-barlow text-xl sm:text-2xl lg:text-[30px] font-semibold leading-[1.1] text-white">
            +91 987 654 321
          </p>
        </div>
      </div>
      <div className="flex w-full items-center gap-4 sm:gap-6 lg:gap-[30px] rounded-[16px] sm:rounded-[20px] border border-[#2B3E38]/70 bg-[#11291E] p-5 sm:p-6 lg:p-[30px] backdrop-blur-[14px]">
        <div className="flex h-11 w-11 sm:h-[50px] sm:w-[50px] shrink-0 items-center justify-center rounded-full bg-[#F97316]">
          <FaEnvelope size={22} color="#FFFFFF" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <p className="font-inter text-sm sm:text-base lg:text-[18px] font-medium leading-[1.1] text-[#E0EAE5]/80">
            Email
          </p>
          <p className="break-all font-barlow text-xl sm:text-2xl lg:text-[30px] font-semibold leading-[1.1] text-white">
            emampl@gmail.com
          </p>
        </div>
      </div>
       <div className="flex w-full items-center gap-4 sm:gap-6 lg:gap-[30px] rounded-[16px] sm:rounded-[20px] border border-[#2B3E38]/70 bg-[#11291E] p-5 sm:p-6 lg:p-[30px] backdrop-blur-[14px]">
        <div className="flex h-11 w-11 sm:h-[50px] sm:w-[50px] shrink-0 items-center justify-center rounded-full bg-[#166FD4]">
          <FaPhoneAlt size={22} color="#FFFFFF" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <p className="font-inter text-sm sm:text-base lg:text-[18px] font-medium leading-[1.1] text-[#E0EAE5]/80">
            Phone
          </p>
          <p className="break-words font-barlow text-xl sm:text-2xl lg:text-[30px] font-semibold leading-[1.1] text-white">
            7766567876
          </p>
        </div>
      </div>
       <div className="flex w-full items-center gap-4 sm:gap-6 lg:gap-[30px] rounded-[16px] sm:rounded-[20px] border border-[#2B3E38]/70 bg-[#11291E] p-5 sm:p-6 lg:p-[30px] backdrop-blur-[14px]">
        <div className="flex h-11 w-11 sm:h-[50px] sm:w-[50px] shrink-0 items-center justify-center rounded-full bg-[#F24793]">
          <FaClock size={22} color="#FFFFFF" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <p className="font-inter text-sm sm:text-base lg:text-[18px] font-medium leading-[1.1] text-[#E0EAE5]/80">
            Support hours
          </p>
          <p className="break-words font-barlow text-xl sm:text-2xl lg:text-[30px] font-semibold leading-[1.1] text-white">
            MON-SAT, 9:30-20:30
          </p>
        </div>
      </div>
    </div>
  );
}
