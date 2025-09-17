import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaInstagram, FaTelegram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-secondary mt-25">
      <div className="content ">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-10 ">
          <div className="flex flex-col gap-3">
            <Image src={"/logo.png"} alt="logo" width={102} height={32} />
            <p className="text-sm">
              Bənzərsiz fürsətlər və hərracların məkanına xoş gəlmisən.
              Qeydiyyatdan keç və hərraca başla!
            </p>
            <span className="mt-5">Bizi izləyin</span>
            <div className="flex gap-4">
              <Button className="rounded-full">
                <FaInstagram />
              </Button>
              <Button className="rounded-full">
                <FaTelegram />
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-3 font-bold">
            <h4 className="text-[#888888] mb-3">Vacib Linklər</h4>
            <Link href={"#"}>Herrac</Link>
            <Link href={"#"}>Elaqe</Link>
            <Link href={"#"}>Qaydalar</Link>
            <Link href={"#"}>Avtomobiller</Link>
            <Link href={"#"}>Haqqinda</Link>
          </div>
           <div className="flex flex-col gap-3 font-bold">
            <h4 className="text-[#888888] mb-3">Diger Linklər</h4>
            <Link href={"#"}>Herrac elan et</Link>
            <Link href={"#"}>Tez tez verilen suallar</Link>
            <Link href={"#"}>Sevimli</Link>
            <Link href={"#"}>Profil</Link>
            <Link href={"#"}>Kategoriya</Link>
          </div>
           <div className="flex flex-col gap-3 font-bold">
            <h4 className="text-[#888888] mb-3">Elaqe</h4>
            <Link href={"#"}>Teklif ve iradlariniz onemlidir.</Link>
            <Link href={"#"}>Phone: +994 99 315 55 45</Link>
            <Link href={"#"}>E-mail: autome2024@gmail.com</Link>
         
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
