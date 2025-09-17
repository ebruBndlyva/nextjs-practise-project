import React from "react";
import Image from "next/image";
import { SkipBack } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[5fr_7fr] justify-center items-center h-screen">
      <div className="hidden md:block h-screen w-full">
        <Image
          src={"/register.png"}
          alt="auth_png"
          width={1024}
          height={1920}
          className="object-cover object-center w-full h-full"
        />
      </div>
      <div className="flex flex-col justify-center items-center h-full w-full relative">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
