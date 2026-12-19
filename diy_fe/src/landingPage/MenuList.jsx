import React from "react";
import { FaLandmark, FaCalendarCheck } from "react-icons/fa";

const MenuList = () => {
  return (
    <section
      id="sejarah"
      className="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-pink-600 sm:text-sm">
            About Jakarta Fair
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
            Mengenal Lebih Dekat
            <span className="text-pink-600"> Jakarta Fair</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
            Pekan Raya Jakarta atau Jakarta Fair merupakan salah satu pameran
            tahunan terbesar di Indonesia yang menghadirkan berbagai produk,
            hiburan, kuliner, dan pengalaman menarik bagi masyarakat.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 md:gap-7 lg:mt-16 lg:gap-8">
          <div className="rounded-2xl bg-pink-50 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100 sm:rounded-3xl sm:p-8 lg:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-600 text-xl text-white sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl">
              <FaLandmark />
            </div>

            <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Sejarah dan Perjalanan
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              PRJ pertama kali diselenggarakan pada tahun 1968. Sejak saat itu,
              Jakarta Fair berkembang menjadi agenda tahunan yang menjadi bagian
              dari perayaan hari jadi Kota Jakarta. Pada tahun 2020 dan 2021,
              penyelenggaraan ditiadakan akibat pandemi COVID-19, sebelum
              kembali digelar pada tahun 2022.
            </p>
          </div>

          <div className="rounded-2xl bg-gray-50 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200 sm:rounded-3xl sm:p-8 lg:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-xl text-white sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl">
              <FaCalendarCheck />
            </div>

            <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Lebih dari Sekadar Pameran
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Jakarta Fair menghadirkan beragam pengalaman dalam satu kawasan,
              mulai dari pameran berbagai produk, pertunjukan musik, wisata
              kuliner, hingga aktivitas hiburan untuk keluarga. Pengunjung dapat
              menikmati berbagai pilihan kegiatan dalam satu acara.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuList;
