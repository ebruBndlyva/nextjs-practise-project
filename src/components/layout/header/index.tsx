import {Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import SelectLang from "../../ui/SelectLang";
import { Button } from "@/components/ui/button";
import MobileMenu from "./MobileMenu";
import { ModeToggle } from "@/components/ui/ModeToggle";
const Header = () => {
  return (
    <header className="w-full py-4 font-poppins dark:bg-[#141414] bg-[#F8F8FA] border-b-1 border-gray-10 fixed z-2">
      <div className="content">
        <div className="flex justify-between items-center w-full">
          <MobileMenu />

          <div className="flex justify-between items-center w-full gap-20">

            <Image src={"/logo.png"} alt="logo" width={102} height={32} />

            <nav className="hidden  items-center w-full lg:flex">
              <ul className="flex justify-between items-center gap-6">
                <li>
                  <Link href={"/"}>Ana səhifə</Link>
                </li>
                <li>
                  <Link href={"/about"}>Haqqında</Link>
                </li>
                <li>
                  <Link href={"/cars"}>Avtomobillər</Link>
                </li>
                <li>
                  <Link href={"/rules"}>Qaydalar</Link>
                </li>
                <li>
                  <Link href={"/contact"}>Əlaqə</Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="border-0 bg-transparent text-black hidden md:block">
              <Heart />
            </button>
            <SelectLang />
            <ModeToggle />
            <Button className="bg-[#3563E9] hover:bg-[#3563E9] hidden md:block">Elan et</Button>
            <Button>Daxil ol</Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
