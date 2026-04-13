"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarLink {
  name: string;
  href: string;
}

const sidebarLinks: SidebarLink[] = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Assignments", href: "/assignments" },
  { name: "Semester Results", href: "/semester-results" },
  { name: "Students", href: "/students" },
  { name: "Courses", href: "/courses" },
  // { name: "Settings", href: "/settings" },
];
const Sidebar = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  const pathname = usePathname();
  return (
    <div className="w-full relative">
      <div
        className={`w-64 z-50 fixed top-0 ${open ? "left-0" : "-left-64"} sm:left-0 transition-all duration-150 bg-gray-800 text-white h-screen p-4`}
      >
        <div className="flex flex-col gap-12">
          <div className="text-2xl font-bold">
            Student <span className="text-blue-500">Sys.</span>
          </div>
          <div className="flex flex-col gap-4">
            {sidebarLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`${link.href === pathname && "bg-gray-700"} hover:bg-gray-700 rounded px-3 py-2 `}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 sm:hidden"
        />
      )}
    </div>
  );
};

export default Sidebar;
