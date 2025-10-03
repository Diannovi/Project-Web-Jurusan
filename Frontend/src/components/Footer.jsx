import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0a3041] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="text-lg font-semibold mb-3">Tentang Kami</h3>
          <p className="text-gray-300 text-sm">
            Ini adalah website berita ter update jurusan Desain Komunikasi Visual (DKV)
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#">Home</a></li>
            <li><a href="#">Berita</a></li>
            <li><a href="#">Prestasi</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Sosial Media</h3>
          <p className="text-gray-300 text-sm">@smk8jember</p>
          <p className="text-gray-300 text-sm">dkv@gmail.com</p>
          <p className="text-gray-300 text-sm">
            SMK Negeri 8 Jember
          </p>
        </div>
      </div>
    </footer>
  );
}
