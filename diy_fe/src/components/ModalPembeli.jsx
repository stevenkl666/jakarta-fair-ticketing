import React from "react";
import { FaX } from "react-icons/fa6";

const ModalPembeli = ({ judul, data, setData, state, onSub }) => {
  function handleChange(e) {
    const newData = {
      ...data,
      [e.target.name]: e.target.value,
    };

    setData(newData);
  }

  const isRegister = judul === "Register" || judul === "Edit data Pembeli";

  return (
    <div
      id="authentication-modal"
      tabIndex={-1}
      aria-hidden={!state.modalAdd}
      className={`${
        state.modalAdd ? "flex" : "hidden"
      } fixed inset-0 z-50 items-center justify-center overflow-y-auto bg-slate-950/70 px-4 py-6 backdrop-blur-sm`}
    >
      <div className="relative w-full max-w-md">
        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-pink-100 bg-gradient-to-r from-pink-50 to-rose-50 px-6 py-5">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-pink-500">
                Jakarta Fair
              </p>

              <h3 className="text-xl font-extrabold text-slate-800">{judul}</h3>
            </div>

            <button
              onClick={() => state.setModalAdd(false)}
              type="button"
              aria-label="Tutup popup"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm transition hover:bg-pink-600 hover:text-white"
            >
              <FaX size={13} />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-5 p-6">
            {isRegister && (
              <div>
                <label
                  htmlFor="nam"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Masukkan Nama Anda
                </label>

                <input
                  type="text"
                  name="nama"
                  value={data ? (data.nama ?? "") : ""}
                  onChange={handleChange}
                  id="nam"
                  placeholder="Masukkan nama lengkap"
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Masukkan Email
              </label>

              <input
                type="email"
                name="email"
                value={data ? (data.email ?? "") : ""}
                onChange={handleChange}
                id="email"
                placeholder="contoh@email.com"
                className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
              />
            </div>

            {judul !== "Edit data Pembeli" && (
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Masukkan Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={data ? (data.password ?? "") : ""}
                  onChange={handleChange}
                  id="password"
                  placeholder="Masukkan password"
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={onSub}
              type="button"
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-pink-200 transition hover:-translate-y-0.5 hover:from-pink-700 hover:to-rose-600 active:translate-y-0"
            >
              {judul === "Register"
                ? "Daftar Sekarang"
                : judul === "Edit data Pembeli"
                  ? "Simpan Perubahan"
                  : "Submit"}
            </button>

            <p className="text-center text-xs text-slate-400">
              Jakarta Fair Administration
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalPembeli;
