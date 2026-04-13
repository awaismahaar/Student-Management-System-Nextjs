import { User } from "@/types";
import { GraduationCap, ReceiptText, UserCheck } from "lucide-react";
import Image from "next/image";

const DashboardProfile = ({ user }: { user: User }) => {
  return (
    <div className="space-y-12">
      <div className="shadow-lg bg-white rounded-lg p-4 sm:p-6">
        <h2 className="text-lg sm:text-2xl font-medium">Welcome {user.name}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          <div className="bg-gray-100 p-4 rounded-lg flex items-center gap-4">
            <GraduationCap /> <span>Final CGPA: 3.8</span>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg flex items-center gap-4">
            <UserCheck /> <span>Attendence 85%</span>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg flex items-center gap-4">
            <ReceiptText /> <span>Dues 12000</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="shadow-lg col-span-12 lg:col-span-5 bg-white rounded-lg p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl">Your Profile</h3>
          <div className="flex items-center justify-center flex-col">
            <Image
              src="/images/user-logo.png"
              alt="Profile Picture"
              width={55}
              height={55}
              className="w-32 h-32 rounded-full mt-4"
            />
            <p className="mt-4 text-lg font-medium">{user.name}</p>
          </div>
        </div>
        <div className="shadow-lg col-span-12 lg:col-span-7 bg-white rounded-lg p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl">Personal details</h3>
          <div className="sm:p-6 space-y-6 text-base text-gray-700">
            <div className="flex justify-between items-center gap-2">
              <p>ID:</p>
              <p>{user.id}</p>
            </div>
            <div className="flex justify-between items-center gap-2">
              <p>Name:</p>
              <p>{user.name}</p>
            </div>
            <div className="flex justify-between items-center gap-2">
              <p>Email:</p>
              <p className="wrap-anywhere">{user.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardProfile;
