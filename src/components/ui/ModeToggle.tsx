"use client";

import * as React from "react";

import { useTheme } from "next-themes";

import Image from "next/image";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const handleTheme = () => {
    if (theme == "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }

  };
  return (
    <div onClick={handleTheme} className="hidden md:block">
      {theme === "dark"
       ?
       <Image src={"/Light_theme.png"} alt="light-theme" width={200} height={200}  /> 
       : 
       <Image src={"/Dark_theme.png"} alt="dark-theme" width={200} height={200}  />}
    </div>
  );
}
