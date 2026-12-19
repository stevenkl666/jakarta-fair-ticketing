import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaTicketAlt } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Beranda", href: "#home" },
    { name: "Sejarah", href: "#sejarah" },
    { name: "Tiket", href: "#tiket" },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-pink-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-pink-600 sm:text-2xl"
        >
          <FaTicketAlt className="shrink-0" />
          <span>
            Jakarta<span className="text-gray-800">Fair.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-600 transition hover:text-pink-600"
            >
              {link.name}
            </a>
          ))}
        </div>

        <Link
          to="/login"
          className="hidden rounded-full border border-pink-600 px-5 py-2.5 text-sm font-bold text-pink-600 transition hover:bg-pink-600 hover:text-white md:inline-flex"
        >
          Admin Login
        </Link>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-xl text-gray-700 transition hover:bg-pink-50 hover:text-pink-600 md:hidden"
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-pink-100 bg-white px-5 py-5 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-pink-50 hover:text-pink-600"
              >
                {link.name}
              </a>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-pink-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-pink-700"
            >
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
