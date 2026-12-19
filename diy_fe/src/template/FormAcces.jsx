import React from "react";
import { Link } from "react-router-dom";

const FormAcces = ({ children, tipe, sub, err }) => {
  const isLogin = tipe === "login";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-100 px-4 py-10 font-sans">
      {/* Background Decoration */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-rose-200/50 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-2xl md:grid-cols-2">
        {/* Left Section */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-pink-600 via-pink-500 to-rose-500 p-8 text-white sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

          <div className="relative z-10">
            <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-widest">
              Jakarta Fair Administration
            </span>

            <h1 className="mt-8 text-4xl font-black leading-tight sm:text-5xl">
              {isLogin ? (
                <>
                  Selamat
                  <br />
                  Datang
                  <br />
                  Kembali!
                </>
              ) : (
                <>
                  Bergabung
                  <br />
                  Bersama
                  <br />
                  Kami!
                </>
              )}
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-pink-50">
              {isLogin
                ? "Masuk ke akun administrator untuk mengelola tiket, pembeli, dan transaksi Jakarta Fair."
                : "Buat akun administrator untuk mulai mengelola informasi dan aktivitas Jakarta Fair."}
            </p>
          </div>

          <div className="relative z-10 mt-12">
            <p className="text-xs text-pink-100">
              © 2026 Jakarta Fair. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-center p-7 sm:p-12">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-widest text-pink-500">
              Administrator Account
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-800">
              {isLogin ? "Masuk Akun" : "Buat Akun"}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {isLogin
                ? "Silakan masukkan email dan password untuk melanjutkan."
                : "Lengkapi informasi berikut untuk mendaftarkan akun."}
            </p>
          </div>

          {children}

          {err && (
            <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
              {err}
            </div>
          )}

          <button
            onClick={sub}
            type="button"
            className="mt-7 w-full rounded-xl bg-pink-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200 transition hover:-translate-y-0.5 hover:bg-pink-700 active:translate-y-0"
          >
            {isLogin ? "Masuk Sekarang" : "Daftar Sekarang"}
          </button>

          <div className="mt-7 text-center text-sm text-slate-500">
            {isLogin ? "Belum mempunyai akun?" : "Sudah mempunyai akun?"}

            <Link
              to={isLogin ? "/register" : "/login"}
              className="ml-1 font-bold text-pink-600 transition hover:text-pink-800 hover:underline"
            >
              {isLogin ? "Daftar di sini" : "Masuk di sini"}
            </Link>
          </div>

          <Link
            to="/"
            className="mt-6 text-center text-xs font-semibold text-slate-400 transition hover:text-pink-600"
          >
            ← Kembali ke halaman utama
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FormAcces;
