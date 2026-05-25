import { ChevronDown } from "../icons";

type SelectFieldProps = {
  label: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
};

export default function SelectField({
  label,
  name,
  options,
  defaultValue,
}: SelectFieldProps) {
  return (
    <label htmlFor={name} className="relative flex w-full flex-col gap-[10px]">
      <span className="text-[14px] leading-[24px] text-[#e8edf7]">{label}</span>
      <div className="relative">
        <select
          id={name}
          name={name}
          defaultValue={defaultValue}
          className="h-[47px] w-full cursor-pointer appearance-none rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.4)] px-[20px] pr-[44px] text-[14px] text-[#e8edf7] focus:border-[rgba(232,237,247,0.3)] focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0a0a0a] text-[#e8edf7]">
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-[20px] top-1/2 size-[11px] -translate-y-1/2 text-[#888]" />
      </div>
    </label>
  );
}
