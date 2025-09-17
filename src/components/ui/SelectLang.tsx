import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectLang() {
  return (
    <div  className=" md:w-full">
      <Select>
        <SelectTrigger className="w-[100px] border-none shadow-none">
          <SelectValue className="text-black" placeholder="AZ" />
        </SelectTrigger>
        <SelectContent className="md:w-full">
          <SelectItem
            value="AZ"
            className="flex items-center justify-between px-3 py-2 text-[#0F0F3F] font-semibold"
          >
            <span>AZ</span>
            <Image
              src="/az_flag.png"
              alt="AZ"
              width={24}
              height={24}
              className="ml-2 rounded-full"
            />
          </SelectItem>
          <SelectItem
            value="RU"
            className="flex items-center justify-between px-3 py-2 text-[#0F0F3F] font-semibold"
          >
            <span>RU</span>
            <Image
              src="/ru_flag.png"
              alt="RU"
              width={24}
              height={24}
              className="ml-2 rounded-full"
            />
          </SelectItem>
          <SelectItem
            value="EN"
            className="flex items-center justify-between px-3 py-2 text-[#0F0F3F] font-semibold"
          >
            <span>EN</span>
            <Image
              src="/en_flag.png"
              alt="EN"
              width={24}
              height={24}
              className="ml-2 rounded-full"
            />
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
