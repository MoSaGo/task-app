import type { ReactNode, InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type BaseProps = {
  label?: string;
  children?: ReactNode;
};

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: "input";
  };

type TextareaProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: "textarea";
  };

type Props = InputProps | TextareaProps;

export default function Input(props: Props) {
  const { label, children, as = "input", ...rest } = props;

  const baseStyles =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500";

  return (
    <div className="mb-4">
      {label && <label className="block mb-1 text-sm">{label}</label>}

      {as === "textarea" ? (
        <textarea
          className={baseStyles}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={baseStyles}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {children}
    </div>
  );
}
