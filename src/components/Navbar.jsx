import React from "react";
import images from "../assets/images";
import { ArrowBigRight, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <div className=" z-100 lg:px-25 px-5 flex items-center justify-between w-full py-6">

      {/* Left: Logo */}
      <div>
        <img src={images.logoContainer} alt="Logo" />
      </div>

      {/* Middle Menus (show only on >= md) */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
        <div className="bg-white/10 text-center h-12 backdrop-blur-lg border border-white/20 rounded-full px-6 py-3 shadow-2xl">
          <ul className="flex gap-5 text-gray-300 font-medium text-md tracking-wide">
            <li className="hover:text-gray-400 font-inter transition">Features</li>
            <li className="hover:text-gray-400 transition">Pricing</li>
            <li className="hover:text-gray-400 transition">FAQs</li>
          </ul>
        </div>
      </div>

      {/* Hamburger (only on < md) */}
      <div className="md:hidden">
        <Menu className="text-white w-8 h-8 cursor-pointer" />
      </div>

      {/* Right: Login button (always visible) */}
      <div className="hidden md:block">
        <button className="hover:scale-110 cursor-pointer w-35 flex justify-center gap-2 text-xl items-center gradient-background text-white font-bold px-6 py-3 rounded-full transition shadow-lg">
          Login <ArrowBigRight />
        </button>
      </div>

      {/* On small screens show only icon, not the full button */}
      <div className="md:hidden">
        <button className="text-white text-lg font-semibold">Login</button>
      </div>

    </div>
  );
};

export default Navbar;
