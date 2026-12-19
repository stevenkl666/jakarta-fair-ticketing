import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import jakartaImage from "../images/jakarta.jpg";

const Main1 = ({ setModalAdd, setModalLog }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-[680px] items-center overflow-hidden bg-gray-950 pt-20 sm:min-h-[720px]"
      style={{
        backgroundImage: `url(${jakartaImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <span className="mb-5 inline-flex max-w-full rounded-full border border-pink-300/40 bg-pink-500/15 px-3 py-2 text-[10px] font-bold tracking-widest text-pink-200 sm:px-4 sm:text-xs">
            EVENT • ENTERTAINMENT • EXPERIENCE
          </span>

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Experience The
            <span className="block text-pink-400">Extraordinary</span>
            Jakarta Fair.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-200 sm:mt-7 sm:text-base md:text-lg lg:mx-0">
            Temukan pengalaman seru dalam satu tempat. Nikmati pameran, hiburan,
            kuliner, dan berbagai pilihan tiket untuk pengalaman Jakarta Fair
            yang tidak terlupakan.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
            <button
              onClick={() => setModalAdd(true)}
              className="group flex min-h-12 items-center justify-center gap-3 rounded-full bg-pink-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-600/30 transition hover:-translate-y-1 hover:bg-pink-700 sm:px-8 sm:text-base"
            >
              Daftar Sekarang
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => setModalLog(true)}
              className="min-h-12 rounded-full border border-white/50 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-gray-900 sm:px-8 sm:text-base"
            >
              Login Pengunjung
            </button>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-gray-200 sm:mt-12 sm:gap-7 sm:text-sm lg:justify-start">
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="shrink-0 text-pink-400" />
              <span>Event Tahunan</span>
            </div>

            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="shrink-0 text-pink-400" />
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="ml-auto max-w-md rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
            <img
              src={jakartaImage}
              alt="Suasana Jakarta Fair"
              className="h-[360px] w-full rounded-2xl object-cover xl:h-[420px]"
            />

            <div className="p-5">
              <p className="text-sm font-semibold text-pink-300">
                THE BIGGEST FAIR
              </p>

              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                Discover More, Experience More.
              </h2>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Main1;
