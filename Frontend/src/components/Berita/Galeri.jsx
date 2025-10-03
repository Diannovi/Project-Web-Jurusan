import React from "react";

const galleryNews = [
 {
    title: "ESKALABER BERPRESTASI",
    img: "/images/17-09-2025.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/27-08-2025.webp",
  },
  {
    title: "RAIH 2 PRESTASI PADA EPIM-IT POLIJE 2025",
    img: "/images/28-07-2025.jpg",
  },
  {
    title:
      "Kontingen Provinsi Jawa Timur yang akan bertanding pada Olimpiade Sains Seameo di Penang, Malaysia.",
    img: "/images/25-05-2025.webp",
  },
  {
    title: "LKS DIKMEN 2025",
    img: "/images/14-05-2025.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/21-02-2025.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/07-11-2024.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/19-10-2024.webp",
  },
  {
    title: "RAIH 2 PRESTASI PADA EPIM-IT POLIJE 2025",
    img: "/images/25-09-2024.webp",
  },
  {
    title:
      "Kontingen Provinsi Jawa Timur yang akan bertanding pada Olimpiade Sains Seameo di Penang, Malaysia.",
    img: "/images/30-08-2024.webp",
  },
  {
    title: "LKS DIKMEN 2025",
    img: "/images/05-07-2024.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/15-05-2024.webp",
  },
    {
    title:
      "Kontingen Provinsi Jawa Timur yang akan bertanding pada Olimpiade Sains Seameo di Penang, Malaysia.",
    img: "/images/14-05-2024.webp",
  },
  {
    title: "LKS DIKMEN 2025",
    img: "/images/11-03-2024.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/10-03-2024.webp",
  },
    {
    title:
      "Kontingen Provinsi Jawa Timur yang akan bertanding pada Olimpiade Sains Seameo di Penang, Malaysia.",
    img: "/images/23-02-2024.webp",
  },
  {
    title: "LKS DIKMEN 2025",
    img: "/images/27-01-2024.webp",
  },
  {
    title: "ESKALABER BERPRESTASI",
    img: "/images/15-01-2024.webp",
  },
    {
    title:
      "Kontingen Provinsi Jawa Timur yang akan bertanding pada Olimpiade Sains Seameo di Penang, Malaysia.",
    img: "/images/16-10-2023.heic",
  },
];

export default function Galeri() {
  return (
    <section className="w-screen mx-auto py-12 px-4">
       <div className="text-center mb-6">
          <p className="text-sm md:text-base text-gray-600">
            <span className="font-semibold">Galeri Berita DKV </span> – 
             Jelajahi dokumentasi kegiatan, event penting, dan prestasi siswa
          yang telah kami rangkum dalam galeri berita ini. ✍ <span className="text-[#FF8C42] font-medium">creativity</span>, 
            <span className="text-[#FF8C42] font-medium"> inspiration</span>, and 
            <span className="text-[#FF8C42] font-medium"> knowledge</span>
          </p>
        </div>



      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryNews.map((news, index) => {
          const formattedDate = new Date(news.date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          });

          return (
            <div
              key={index}
              className="relative group  overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
     
              <img
                src={news.img}
                alt={news.title}
                className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
              />
  
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4">
                <h2 className="text-white font-semibold text-lg leading-snug">
                  {news.title}
                </h2>
                <p className="text-gray-300 text-xs mt-1">{formattedDate}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
