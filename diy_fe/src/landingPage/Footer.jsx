import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTicketAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          <div>
            <div className="flex items-center gap-3 text-xl font-extrabold text-pink-500 sm:text-2xl">
              <FaTicketAlt />
              JakartaFair.
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
              Platform pemesanan tiket Jakarta Fair. Temukan pengalaman menarik,
              hiburan, dan berbagai pilihan kegiatan dalam satu tempat.
            </p>
          </div>

          <div className="md:text-right">
            <h3 className="font-bold">Jelajahi</h3>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-400 md:justify-end">
              <a href="#home" className="transition hover:text-pink-400">
                Beranda
              </a>

              <a href="#sejarah" className="transition hover:text-pink-400">
                Sejarah
              </a>

              <a href="#tiket" className="transition hover:text-pink-400">
                Tiket
              </a>
            </div>

            <div className="mt-7 flex gap-4 text-lg text-gray-400 md:justify-end">
              <FaFacebookF />
              <FaInstagram />
              <FaTwitter />
              <FaYoutube />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-xs text-gray-500 sm:mt-12 sm:pt-7 sm:text-sm">
          © {new Date().getFullYear()} Jakarta Fair. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
