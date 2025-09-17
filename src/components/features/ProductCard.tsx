import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import {
  BadgeCheck,
  Clock,
  DollarSign,
  Heart,
  Share2,
  ShoppingBag,
} from "lucide-react";
import { Button } from "../ui/button";

const ProductCard = ({ data, showFeaturedBadge }: any) => {
  console.log("Full data:", data);
  console.log("Days posted:", data?.days_posted);

  return (
    <Card className="p-0">
      <CardHeader className="w-full relative p-0">
        <CardTitle className="hidden"></CardTitle>
        <Image
          src={"/car.jpg"}
          width={560}
          height={220}
          alt="car-image"
          className="object-cover object-center w-full rounded-t-xl h-60"
        />
        <div className="flex w-full absolute bottom-1.5 left-0 justify-between backdrop-blur-sm bg-black/10 p-3 text-white text-sm">
          <span className="flex items-center gap-0.5">
            <Clock className="size-4" />
            {data?.days_posted || "N/A"}
          </span>
          <span className="flex items-center gap-0.5">
            {data?.price || "16,500₼"}
            <DollarSign className="size-4" />
          </span>
          <span className="flex items-center gap-0.5">
            {data?.condition || "Yeni"}
            <BadgeCheck className="size-4" />
          </span>
        </div>
        <div className="absolute top-0 left-0 bg-transparent flex justify-between p-3 w-full">
          <div className="flex items-center gap-2">
            <Button className="rounded-full bg-[#12B554] text-white">
              <ShoppingBag />
            </Button>
            {data?.is_featured && (
              <Button className="rounded-full bg-[#2957f0] text-white">
                <BadgeCheck />
              </Button>
            )}
          </div>
          <Button className="rounded-full bg-[#7b808b] text-white">
            <Heart />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-3">
        <h3 className="text-[18px] font-semibold">
          {data?.brand} {data?.model}
        </h3>
        <p className="mt-2">
          {data?.color}, {data?.engine}, {data?.transmission}, {data?.power},{" "}
          {data?.drivetrain}, Kupe ...
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between px-3 pb-3">
        {showFeaturedBadge && (
          <span className="bg-gradient-to-r from-[#1FD6FF] via-[#2F80EF] to-[#3563E9] px-6 py-2 text-white text-xs rounded-sm">
            Seçilmiş
          </span>
        )}
        <span className="px-4 py-2 text-sm rounded-sm bg-secondary">
          {data?.mileage || "150000 km"}
        </span>
        <span className="px-6 py-2 text-sm rounded-sm bg-secondary">
          Il {data?.year || "2008"}
        </span>
        <Button className="bg-secondary text-black">
          <Share2 className="size-3" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
