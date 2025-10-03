import { MenuIcon, X, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();
  const navItems = ["Home", "Berita", "Prestasi", "Galeri", "Kontak"];

  return (
    <>
      <nav className="z-50 flex bg-[#0a3041] w-full h-16 fixed top-0 left-0 items-center justify-between px-4 sm:px-6 lg:px-8 shadow-lg">
        {/* Logo */}
        <div
          className="font-bold text-xl tracking-tight"
          style={{ color: "#FF8C42" }}
        >
          Desain Komunikasi Visual
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {/* Navigation Links */}
          <ul className="flex gap-8 font-medium">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="transition-all duration-300 hover:scale-105 px-3 py-2 rounded-lg hover:bg-white/10"
                  style={{ color: "#FF8C42" }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Search Bar */}
          <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-[#FF8C42]/30 transition-all duration-300 hover:border-[#FF8C42]">
            <Search className="w-4 h-4 mr-2" style={{ color: "#FF8C42" }} />
            <input
              type="text"
              placeholder="Cari berita..."
              className="outline-none text-sm w-32 bg-transparent placeholder-[#FF8C42]/70"
              style={{ color: "#FF8C42" }}
            />
          </div>

          {/* Sign In Button */}
          <button
            onClick={() => navigate("/login")}
            className="bg-[#FF8C42] hover:bg-[#FFB347] text-white font-semibold text-sm px-6 py-2 rounded-full transition-all duration-300 cursor-pointer hover:shadow-lg"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 relative cursor-pointer transition-all duration-300 hover:bg-white/10 rounded-lg"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <div className="relative w-6 h-6">
            <MenuIcon
              className={`w-6 h-6 absolute top-0 left-0 transition-all duration-300 ${
                isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
              }`}
              style={{ color: "#FF8C42" }}
            />
            <X
              className={`w-6 h-6 absolute top-0 left-0 transition-all duration-300 ${
                isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
              }`}
              style={{ color: "#FF8C42" }}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-16 right-0 z-40 w-80 h-[calc(100vh-4rem)] bg-[#0a3041] border-l border-[#FF8C42]/20 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Mobile Search */}
          <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-3 mb-6 border border-[#FF8C42]/30">
            <Search className="w-4 h-4 mr-3" style={{ color: "#FF8C42" }} />
            <input
              type="text"
              placeholder="Cari berita..."
              className="outline-none text-sm flex-1 bg-transparent placeholder-[#FF8C42]/70"
              style={{ color: "#FF8C42" }}
            />
          </div>

          {/* Mobile Navigation Links */}
          <ul className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="block px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] font-medium"
                  style={{ color: "#FF8C42" }}
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6 border-t border-[#FF8C42]/20">
            <button className="w-full bg-[#FF8C42] hover:bg-[#FFB347] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300">
              Sign In
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
