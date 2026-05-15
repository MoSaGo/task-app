import type { InputHTMLAttributes } from "react";

type Props = {
  label?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function Checkbox({ label, ...props }: Props) {
  return (
    <label className="flex items-center gap-2 cursor-pointer mb-4">
      <input
        type="checkbox"
        className="w-4 h-4 border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
        {...props}
      />
      {label && <span className="text-sm">{label}</span>}
    </label>
  );
}