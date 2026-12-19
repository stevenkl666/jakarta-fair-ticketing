import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Dashboard from "../template/Dashboard";
import { convertToRp } from "../currency";
import {
  FaTicket,
  FaUsers,
  FaReceipt,
  FaMoneyBillWave,
  FaArrowTrendUp,
  FaArrowRight,
  FaCalendarDays,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const API = "http://localhost:3100";

const formatTanggal = (tanggal) => {
  if (!tanggal) return "-";

  const date = new Date(`${String(tanggal).substring(0, 10)}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const DashboardHome = () => {
  const [tickets, setTickets] = useState([]);
  const [buyers, setBuyers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const [ticketResponse, buyerResponse, transactionResponse] =
          await Promise.all([
            axios.get(`${API}/menu/`),
            axios.get(`${API}/pembeli/`),
            axios.get(`${API}/transaksi/`),
          ]);

        setTickets(ticketResponse.data.data || []);
        setBuyers(buyerResponse.data.data || []);
        setTransactions(transactionResponse.data.data || []);
      } catch (err) {
        console.error("Gagal mengambil data dashboard:", err);
        setError(
          "Data dashboard gagal dimuat. Pastikan backend Express berjalan.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const totalStok = tickets.reduce(
    (total, item) => total + Number(item.stock || 0),
    0,
  );

  const totalPendapatan = transactions.reduce(
    (total, item) => total + Number(item.Cart?.total_harga || 0),
    0,
  );

  const grafik = useMemo(() => {
    const hasil = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - i);

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      const jumlah = transactions
        .filter((item) => {
          return String(item.tanggal_pembelian || "").substring(0, 10) === key;
        })
        .reduce(
          (total, item) => total + Number(item.Cart?.total_harga || 0),
          0,
        );

      hasil.push({
        tanggal: date.toLocaleDateString("id-ID", { weekday: "short" }),
        jumlah,
      });
    }

    return hasil;
  }, [transactions]);

  const nilaiMaksimum = Math.max(...grafik.map((item) => item.jumlah), 1);

  const statistik = [
    {
      judul: "Jenis Tiket",
      nilai: tickets.length,
      deskripsi: "Tipe tiket terdaftar",
      icon: <FaTicket />,
      warna: "bg-pink-100 text-pink-600",
      link: "/menu",
    },
    {
      judul: "Total Stok",
      nilai: totalStok.toLocaleString("id-ID"),
      deskripsi: "Tiket tersedia",
      icon: <FaArrowTrendUp />,
      warna: "bg-blue-100 text-blue-600",
      link: "/menu",
    },
    {
      judul: "Total Pembeli",
      nilai: buyers.length.toLocaleString("id-ID"),
      deskripsi: "Akun pembeli terdaftar",
      icon: <FaUsers />,
      warna: "bg-purple-100 text-purple-600",
      link: "/pembeli",
    },
    {
      judul: "Total Transaksi",
      nilai: transactions.length.toLocaleString("id-ID"),
      deskripsi: "Transaksi tercatat",
      icon: <FaReceipt />,
      warna: "bg-orange-100 text-orange-600",
      link: "/transaksi",
    },
  ];

  return (
    <Dashboard page="/dashboard">
      {/* WELCOME */}
      <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-pink-700 via-pink-600 to-rose-400 p-6 text-white shadow-lg shadow-pink-100 sm:p-8">
        <div className="relative z-10">
          <p className="mb-2 text-sm font-medium text-pink-100">
            ADMINISTRATION OVERVIEW
          </p>

          <h1 className="text-2xl font-extrabold sm:text-3xl">
            Selamat Datang di Dashboard!
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-pink-50">
            Pantau aktivitas penjualan dan kelola operasional tiket Jakarta Fair
            melalui satu tempat.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-pink-600 transition hover:bg-pink-50"
            >
              Kelola Tiket <FaArrowRight className="ml-2 inline" />
            </Link>

            <Link
              to="/transaksi"
              className="rounded-xl border border-white/50 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Lihat Transaksi
            </Link>
          </div>
        </div>
      </section>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <div className="mb-8">
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-slate-800">
            Ringkasan Data
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Informasi terbaru dari sistem Jakarta Fair.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistik.map((item) => (
            <Link
              to={item.link}
              key={item.judul}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.judul}
                  </p>

                  <h3 className="mt-3 text-3xl font-extrabold text-slate-800">
                    {loading ? "..." : item.nilai}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.deskripsi}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${item.warna}`}
                >
                  {item.icon}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-pink-600">
                Lihat detail
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* REVENUE + STOCK */}
      <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-extrabold text-slate-800">
                Grafik Pendapatan
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Berdasarkan transaksi tujuh hari terakhir
              </p>
            </div>

            <span className="rounded-lg bg-pink-50 px-3 py-2 text-xs font-bold text-pink-600">
              7 Hari
            </span>
          </div>

          <div className="mt-6">
            {loading ? (
              <div className="flex h-48 items-center justify-center text-sm text-slate-400">
                Memuat grafik...
              </div>
            ) : (
              <div className="flex h-48 items-end justify-around gap-3 border-b border-l border-slate-100 px-3 pb-0 pt-4">
                {grafik.map((item, index) => {
                  const tinggi =
                    item.jumlah > 0
                      ? Math.max((item.jumlah / nilaiMaksimum) * 100, 5)
                      : 2;

                  return (
                    <div
                      key={index}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div className="flex h-full w-full items-end justify-center">
                        <div
                          title={convertToRp(item.jumlah)}
                          style={{ height: `${tinggi}%` }}
                          className={`w-full max-w-10 rounded-t-lg transition ${
                            item.jumlah > 0
                              ? "bg-pink-500 hover:bg-pink-700"
                              : "bg-slate-100"
                          }`}
                        />
                      </div>

                      <span className="pb-2 text-[11px] font-semibold text-slate-400">
                        {item.tanggal}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Grafik menampilkan total nilai transaksi per hari, bukan jumlah
            tiket.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-lg text-green-600">
              <FaMoneyBillWave />
            </div>

            <div>
              <h2 className="font-extrabold text-slate-800">
                Total Pendapatan
              </h2>
              <p className="text-xs text-slate-400">
                Seluruh transaksi tercatat
              </p>
            </div>
          </div>

          <h3 className="mt-6 break-words text-2xl font-extrabold text-slate-800">
            {loading ? "Memuat..." : convertToRp(totalPendapatan)}
          </h3>

          <div className="mt-5 rounded-xl bg-green-50 p-4">
            <p className="text-xs leading-relaxed text-green-700">
              Nilai dihitung dari total harga pada setiap transaksi yang
              tersimpan di database.
            </p>
          </div>

          <Link
            to="/transaksi"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-pink-600 hover:text-pink-700"
          >
            Lihat transaksi <FaArrowRight />
          </Link>
        </section>
      </div>

      {/* RECENT TRANSACTIONS */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 sm:p-6">
          <div>
            <h2 className="font-extrabold text-slate-800">Transaksi Terbaru</h2>
            <p className="mt-1 text-xs text-slate-400">
              Lima transaksi terakhir yang tercatat
            </p>
          </div>

          <Link
            to="/transaksi"
            className="text-xs font-bold text-pink-600 hover:underline"
          >
            Lihat Semua <FaArrowRight className="ml-1 inline" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-6 py-4">Pembeli</th>
                <th className="px-6 py-4">Nama Tiket</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Jumlah</th>
                <th className="px-6 py-4">Total</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-600">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center">
                    Memuat transaksi...
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center">
                    Belum ada transaksi yang tercatat.
                  </td>
                </tr>
              ) : (
                [...transactions]
                  .sort(
                    (a, b) =>
                      new Date(b.tanggal_pembelian || 0) -
                      new Date(a.tanggal_pembelian || 0),
                  )
                  .slice(0, 5)
                  .map((item, index) => (
                    <tr key={item.id || index} className="hover:bg-pink-50/40">
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {item.Pembeli?.nama || "-"}
                      </td>
                      <td className="px-6 py-4">
                        {item.Cart?.Ticket?.title || "-"}
                      </td>
                      <td className="px-6 py-4">
                        {formatTanggal(item.tanggal_pembelian)}
                      </td>
                      <td className="px-6 py-4">
                        {item.Cart?.jumlah_barang ?? "-"}
                      </td>
                      <td className="px-6 py-4 font-bold text-pink-600">
                        {convertToRp(item.Cart?.total_harga || 0)}
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-6 flex items-center gap-2 text-xs text-slate-400">
        <FaCalendarDays />
        Data ditampilkan berdasarkan informasi yang tersedia di database.
      </p>
    </Dashboard>
  );
};

export default DashboardHome;
