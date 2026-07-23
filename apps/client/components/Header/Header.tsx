import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="w-full max-w-365.5 mx-auto py-5 px-5 flex items-center justify-between border-b border-gray-400">
      <Logo />
      <Navigation />
      <HeaderActions />
    </header>
  );
}
