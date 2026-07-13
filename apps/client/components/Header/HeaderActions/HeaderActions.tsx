import IconButton from "@/components/IconButton";
import User from "@/components/icons/user.svg";
import Cart from "@/components/icons/cart.svg";

export default function HeaderActions() {
  return (
    <div className="flex items-center gap-2">
      <IconButton>
        <User />
      </IconButton>
      <IconButton>
        <Cart />
      </IconButton>
    </div>
  );
}
