export default function InputFields({
  id,
  label,
  type = "text",
  name,
  autoComplete,
}) {
  return (
    <div className="flex w-full flex-col gap-[10px]">
      <label
        htmlFor={id}
        className="block w-full font-inter text-[14px] font-medium leading-[100%] text-white/80"
      >
        {label}
      </label>
      <div className="flex h-[52px] w-full items-center rounded-[10px] bg-white/5 px-[20px] py-[14px]">
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          className="w-full min-w-0 border-0 bg-transparent font-inter text-[14px] text-white outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0"
        />
      </div>
    </div>
  );
}
