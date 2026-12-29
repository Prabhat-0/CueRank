
export default function InputField({
  id,
  label,
  type = "text",
  name,
  autoComplete,
  placeholder,
  variant = "default",
}) {
  const inputBoxClasses =
    variant === "registration"
      ? "flex h-[50px] w-full flex-row items-center gap-[12px] rounded-[10px] bg-white/5 px-4 sm:px-5 py-[14px]"
      : "flex h-[52px] w-full items-center rounded-[10px] bg-white/5  px-4 sm:px-5 py-[14px]";

  return (
    <div className="flex w-full flex-col gap-[10px]">

      <label
        htmlFor={id}
        className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
      >
        {label}
      </label>

      <div className={inputBoxClasses}>
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="w-full min-w-0 border-0 bg-transparent font-inter text-[16px] sm:text-[14px] text-white outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0"
        />
      </div>

    </div>
  );
}
