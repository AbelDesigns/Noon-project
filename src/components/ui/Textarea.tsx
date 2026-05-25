type TextareaProps = {
  label: string;
  name: string;
  placeholder?: string;
  rows?: number;
};

export default function Textarea({
  label,
  name,
  placeholder,
  rows = 5,
}: TextareaProps) {
  return (
    <label htmlFor={name} className="flex w-full flex-col gap-[10px]">
      <span className="text-[14px] leading-[24px] text-[#e8edf7]">{label}</span>
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        className="w-full resize-none rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.4)] px-[20px] py-[14px] text-[14px] leading-[22px] text-[#e8edf7] placeholder:text-[#5a5a5a] focus:border-[rgba(232,237,247,0.3)] focus:outline-none"
      />
    </label>
  );
}
