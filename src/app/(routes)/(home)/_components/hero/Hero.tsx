"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import ProductCard from "@/components/features/ProductCard";
import { cars } from "@/app/constants";
import SelectFeature from "./SelectFeature";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="py-25 content">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className=" container mx-auto px-10 lg:px-20"
      >
        <CarouselContent className="!p-0">
          {cars.map((car) => (
            <CarouselItem key={car.id} className=" md:basis-1/2 border-none ">
              <ProductCard  data={car} showFeaturedBadge={true} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0" />
        <CarouselNext className="right-0" />
      </Carousel>
      <div className="flex items-center justify-between gap-5 bg-secondary mt-20 p-10 rounded-sm border-1 border-gray-200">
        <div className="flex flex-col gap-3">
          <h5 className='text-[#868586]'>Muherrik hecmi</h5>
          <SelectFeature />
        </div>
         <div className="flex flex-col gap-3">
          <h5 className='text-[#868586]'>Modeli</h5>
          <SelectFeature />
        </div>
         <div className="flex flex-col gap-3">
          <h5 className='text-[#868586]'>Il</h5>
          <SelectFeature />
        </div>
         <div className="flex flex-col gap-3">
          <h5 className='text-[#868586]'>Kilometr</h5>
          <SelectFeature />
        </div>
         <div className="flex flex-col gap-3">
          <h5 className='text-[#868586]'>Reng</h5>
          <SelectFeature />
        </div>
        <Button className="bg-white border-1 border-blue-500 text-blue-500 hover:bg-white mt-10">Axtar</Button>
         <div className="flex flex-col gap-3">
          <h5 className='text-[#868586]'>Sifirla</h5>
          <SelectFeature />
        </div>
      </div>
    </section>
  );
};

export default Hero;
