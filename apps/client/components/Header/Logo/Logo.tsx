import Link from "next/link";
import LogoIcon from "@/components/icons/logo.svg";

export default function Logo() {
  return (
    <Link href="/">
      <LogoIcon className="text-foreground" />
    </Link>
  );
}
