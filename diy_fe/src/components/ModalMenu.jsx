import React, { useEffect, useState } from "react";
import { FaX, FaTicket } from "react-icons/fa6";

import tiketReguler from "../images/tiket_reguler.png";
import tiketVip from "../images/tiket_vip.png";
import tiketFamily from "../images/tiket_family.png";

const pilihanGambar = [
  {
    id: "tiket_reguler",
    nama: "Reguler",
    gambar: tiketReguler,
  },
  {
    id: "tiket_vip",
    nama: "VIP",
    gambar: tiketVip,
  },
  {
    id: "tiket_family",
    nama: "Family",
    gambar: tiketFamily,
  },
];

const ModalMenu = ({ state, judul, data, setData, onSub, loading }) => {
  const [jenisTiket, setJenisTiket] = useState("tiket_reguler");

  // Menentukan gambar ketika modal dibuka atau data tiket berubah
  useEffect(() => {
    if (!state.modalAdd || !data) return;

    const nama = String(data.title || "").toLowerCase();
    const gambar = String(data.gambar || "").toLowerCase();

    let pilihan = "tiket_reguler";

    if (gambar.includes("vip") || nama.includes("vip")) {
      pilihan = "tiket_vip";
    } else if (
      gambar.includes("family") ||
      gambar.includes("keluarga") ||
      nama.includes("family") ||
      nama.includes("keluarga")
    ) {
      pilihan = "tiket_family";
    }

    setJenisTiket(pilihan);

    setData((previous) => ({
      ...previous,
      gambar: pilihan,
    }));
  }, [state.modalAdd, data?.id]);

  // Mengubah input form
  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((previous) => ({
      ...previous,
      [name]:
        name === "harga" || name === "stock"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  // Memilih gambar tiket
  const handleJenisTiket = (value) => {
    setJenisTiket(value);

    setData((previous) => ({
      ...previous,
      gambar: value,
    }));
  };

  if (!data) return null;

  return (
    <div
      className={`${
        state.modalAdd ? "flex" : "hidden"
      } fixed inset-0 z-50 items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm`}
    >
      <div className="relative my-6 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5 sm:px-8">
          <div>
            <div className="flex items-center gap-2 text-pink-600">
              <FaTicket />

              <span className="text-xs font-bold uppercase tracking-widest">
                Jakarta Fair Management
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-extrabold text-gray-900">
              {judul}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Lengkapi informasi tiket di bawah ini.
            </p>
          </div>

          <button
            onClick={() => state.setModalAdd(false)}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-red-100 hover:text-red-600"
          >
            <FaX />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={onSub} className="space-y-6 p-6 sm:p-8">
          {/* NAMA TIKET */}
          <div>
            <label className="mb-2 block text-sm font-bold text-gray-700">
              Nama Tiket
            </label>

            <input
              type="text"
              name="title"
              value={data.title ?? ""}
              onChange={handleChange}
              placeholder="Contoh: Tiket Reguler"
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
              required
            />
          </div>

          {/* HARGA DAN STOK */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Harga Tiket (Rp)
              </label>

              <input
                type="number"
                name="harga"
                min="0"
                value={data.harga ?? ""}
                onChange={handleChange}
                placeholder="125000"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Jumlah Stok
              </label>

              <input
                type="number"
                name="stock"
                min="0"
                value={data.stock ?? ""}
                onChange={handleChange}
                placeholder="100"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
                required
              />
            </div>
          </div>

          {/* DESKRIPSI */}
          <div>
            <label className="mb-2 block text-sm font-bold text-gray-700">
              Deskripsi Tiket
            </label>

            <textarea
              name="deskripsi"
              value={data.deskripsi ?? ""}
              onChange={handleChange}
              rows="3"
              placeholder="Jelaskan fasilitas atau informasi tiket..."
              className="w-full resize-y rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
              required
            />
          </div>

          {/* PILIH GAMBAR */}
          <div>
            <label className="mb-3 block text-sm font-bold text-gray-700">
              Jenis Gambar Tiket
            </label>

            <div className="grid grid-cols-3 gap-3">
              {pilihanGambar.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJenisTiket(item.id)}
                  className={`overflow-hidden rounded-xl border-2 text-left transition ${
                    jenisTiket === item.id
                      ? "border-pink-600 bg-pink-50"
                      : "border-gray-200 hover:border-pink-300"
                  }`}
                >
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    className="h-24 w-full object-cover"
                  />

                  <div className="px-2 py-3 text-center">
                    <span className="text-xs font-bold text-gray-800">
                      {item.nama}
                    </span>

                    {jenisTiket === item.id && (
                      <p className="mt-1 text-[10px] font-bold text-pink-600">
                        DIPILIH
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-2 text-xs text-gray-500">
              Pilih gambar yang sesuai dengan kategori tiket.
            </p>
          </div>

          {/* TANGGAL */}
          <div>
            <label className="mb-2 block text-sm font-bold text-gray-700">
              Tanggal Acara
            </label>

            <input
              type="date"
              name="jadwal"
              value={data.jadwal ? String(data.jadwal).substring(0, 10) : ""}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
              required
            />
          </div>

          {/* BUTTON */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => state.setModalAdd(false)}
              className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-600 transition hover:bg-gray-100"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-pink-600 px-7 py-3 font-bold text-white shadow-lg shadow-pink-200 transition hover:bg-pink-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Menyimpan..." : "Simpan Tiket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalMenu;
