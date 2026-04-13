import { User } from "@/types";
import { Logs, User2Icon } from "lucide-react";

const Navbar = ({
  setOpen,
  user,
  logout,
}: {
  setOpen: (open: boolean) => void;
  user: User;
  logout: () => void;
}) => {
  return (
    <div className="flex justify-between items-center w-full h-16 px-4 bg-white shadow">
      <Logs onClick={() => setOpen(true)} className="visible sm:invisible" />
      <div className="flex items-center gap-1">
        <User2Icon />
        <span>{user.name}</span>
        <button onClick={logout} className="ml-4 px-3 py-1 bg-red-500 text-white rounded cursor-pointer hover:bg-red-400 transition-all duration-300">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
