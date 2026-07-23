import { ButtonHTMLAttributes, ReactNode } from "react";

type IconButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
  };

export default function IconButton({
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      className="flex h-10 w-10 items-center justify-center cursor-pointer hover:text-orange-500 active:text-teal-500 transition duration-300"
      {...props}
    >
      {children}
    </button>
  );
}
