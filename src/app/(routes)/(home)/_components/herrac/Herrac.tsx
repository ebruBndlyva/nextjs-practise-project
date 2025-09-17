import { cars } from "@/app/constants";
import ProductCard from "@/components/features/ProductCard";
import React from "react";

const Herrac = () => {
  return (
    <section className="py-15 content bg-secondary">
      <div className="flex flex-col items-center gap-3">
        <h2 className="font-semibold text-2xl">Hərraclar</h2>
        <p className="text-[#868586]">
          Növbəti hərracı qazanmaq üçün birinci tapmaq lazımdı
        </p>
      </div>
      <div className="flex mt-10 justify-between items-center">
        <h3 className="font-semibold text-xl">Avtomobiller</h3>
        <div className="flex gap-2">
          <span className="text-blue-500">Yeni</span>
          <span className="text-[#868586]">Tezlikle bitecek</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
        {cars.map((car) => (
          <ProductCard key={car.id} data={car} />
        ))}
      </div>
    </section>
  );
};

export default Herrac;
