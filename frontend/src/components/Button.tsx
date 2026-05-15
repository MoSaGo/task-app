import type { ReactNode, ButtonHTMLAttributes } from "react";
import { buttonVariants } from "@/styles/buttonVariants";

type Variant = keyof typeof buttonVariants;

type Props = {
    children: ReactNode;
    variant?: Variant;
    loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({children, variant = "primary", disabled, ...props }: Props) {
    const base =
        "px-4 py-1 rounded-md font-medium transition disabled:opacity-50 disabled:cursor-not-allowed";

    return (
        <button
            className={`${base} ${buttonVariants[variant]}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}