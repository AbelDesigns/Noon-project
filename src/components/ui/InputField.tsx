type InputFieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
};

export default function InputField({
  label,
  name,
  type = "text",
  placeholder,
}: InputFieldProps) {
  return (
    <label htmlFor={name} className="flex w-full flex-col gap-[10px]">
      <span className="text-[14px] leading-[24px] text-[#e8edf7]">{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="h-[47px] w-full rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.4)] px-[20px] text-[14px] text-[#e8edf7] placeholder:text-[#5a5a5a] focus:border-[rgba(232,237,247,0.3)] focus:outline-none"
      />
    </label>
  );
}
