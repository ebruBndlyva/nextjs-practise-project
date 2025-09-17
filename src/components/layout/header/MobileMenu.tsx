"use client";

import { Heart, HeartCrack, Moon, Sun, User, User2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { FaBars } from "react-icons/fa";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import SelectLang from "@/components/ui/SelectLang";
import { useTheme } from "next-themes";

const MobileMenu = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };


  return (
    <div className="z-120 lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            className="border-none bg-transparent shadow-none"
          >
            <FaBars className="size-6" />
          </Button>
        </SheetTrigger>
        <SheetContent className="bg-[#F8F8FA] p-4">
          <SheetHeader>
            <SheetTitle className="flex w-full justify-center">
              <Image src={"/logo.png"} alt="logo" width={102} height={32} />
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-10 grid-flow-col">
              <Button className="bg-[#3563E9] hover:bg-[#3563E9]">
                <User2Icon />
              </Button>

              <Button className="border-0 bg-transparent text-black ">
                <Heart />
              </Button>

              <div
                className={`py-1 px-1 rounded-full flex ${
                  isDark ? "bg-black justify-end" : "bg-yellow-400 justify-start"
                }`}
              >
                <button
                  onClick={toggleTheme}
                  className={`rounded-full py-1 px-2 ${
                    isDark ? "bg-white text-black" : "bg-white text-yellow-400"
                  }`}
                >
                  {isDark ? (
                    <Moon className="size-4" />
                  ) : (
                    <Sun className="size-4" />
                  )}
                </button>
              </div>
            </div>
            <nav className="flex items-center w-full bg-white p-4 rounded-md ">
              <ul className="flex flex-col justify-betweenitems-center gap-6 w-full">
                <li className="border-b-1 border-b-gray-200 w-full py-2">
                  <Link href={"/"}>Ana səhifə</Link>
                </li>
                <li className="border-b-1 border-b-gray-200 w-full py-2">
                  <Link href={"/about"}>Haqqında</Link>
                </li>
                <li className="border-b-1 border-b-gray-200 w-full py-2">
                  <Link href={"/cars"}>Avtomobillər</Link>
                </li>
                <li className="border-b-1 border-b-gray-200 w-full py-2">
                  <Link href={"/rules"}>Qaydalar</Link>
                </li>
                <li className="border-b-1 border-b-gray-200 w-full py-2">
                  <Link href={"/contact"}>Əlaqə</Link>
                </li>
              </ul>
            </nav>
            <SelectLang />
            <Button className="bg-blue-500 w-full">Elan et</Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
