import React from "react";

export default function HeroSection() {
  return (
    <section className="w-screen h-[80vh] flex justify-center items-center mt-20">
      <div className="relative overflow-hidden rounded-2xl shadow-lg group w-full mx-4 h-full">
        <img
          src="/images/17-09-2025.webp"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

      
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10"></div>

        <div className="absolute bottom-0 left-0 w-full p-5">
          <h2 className="text-xl md:text-2xl font-bold text-white">
           ESKALABER BERPRESTASI
          </h2>
          <p className="text-white/80 text-sm md:text-base mt-2">
           Selamat dan sukses kepada Ekstrakurikuler Pencak Organisasi SMKN 8 Jember yang dalam kesempatan ini
          </p>
           <p className="text-white/70 text-xs md:text-sm mt-1">
            20 September 2025
          </p>
        </div>
      </div>
    </section>
  );
}
