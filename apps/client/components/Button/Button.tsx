import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
  };

export default function Button({
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className="w-fit rounded-md bg-teal-500 cursor-pointer px-12 py-3 text-sm font-semibold transition duration-300 hover:bg-teal-600 focus:bg-teal-800"
      {...props}
    >
      {children}
    </button>
  );
}
