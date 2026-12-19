import React, { useEffect, useState } from "react";
import Dashboard from "../template/Dashboard";
import axios from "axios";
import { convertToRp } from "../currency";

const Transaksi = () => {
  const [data, setData] = useState([]);

  const getAllData = async () => {
    try {
      const response = await axios.get("http://localhost:3100/transaksi/");
      setData(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data transaksi:", error);
    }
  };

  useEffect(() => {
    getAllData();
  }, []);

  const totalPendapatan = data.reduce(
    (total, item) => total + Number(item.Cart?.total_harga || 0),
    0,
  );

  return (
    <Dashboard page="/transaksi">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Data Transaksi</h1>
          <p className="mt-1 text-sm text-slate-500">
            Pantau seluruh aktivitas pembelian tiket Jakarta Fair.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Transaksi
            </p>
            <h2 className="mt-2 text-3xl font-bold text-pink-600">
              {data.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Pendapatan
            </p>
            <h2 className="mt-2 text-2xl font-bold text-pink-600">
              {convertToRp(totalPendapatan)}
            </h2>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
          <div className="border-b border-pink-100 px-5 py-4">
            <h2 className="font-bold text-slate-800">
              Riwayat Pembelian Tiket
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Daftar transaksi pembelian tiket
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-pink-600 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-6 py-4">Nomor</th>
                  <th className="px-6 py-4">Pembeli</th>
                  <th className="px-6 py-4">Tanggal Pembelian</th>
                  <th className="px-6 py-4">Nama Tiket</th>
                  <th className="px-6 py-4">Jumlah Tiket</th>
                  <th className="px-6 py-4">Total Harga</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {data.length > 0 ? (
                  data.map((e, i) => (
                    <tr
                      key={e.id || i}
                      className="transition hover:bg-pink-50/50"
                    >
                      <td className="px-6 py-4 font-semibold text-slate-500">
                        {i + 1}
                      </td>

                      <td className="px-6 py-4 font-semibold text-slate-700">
                        {e.Pembeli?.nama || "-"}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {e.tanggal_pembelian
                          ? new Date(e.tanggal_pembelian).toLocaleDateString(
                              "id-ID",
                              {
                                day: "2-digit",
                                month: "long",
                                year: "numeric",
                              },
                            )
                          : "-"}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-lg bg-pink-50 px-3 py-1.5 font-semibold text-pink-600">
                          {e.Cart?.Ticket?.title || "-"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {e.Cart?.jumlah_barang || 0}
                      </td>

                      <td className="px-6 py-4 font-bold text-slate-700">
                        {convertToRp(e.Cart?.total_harga || 0)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-slate-400"
                    >
                      Belum ada transaksi pembelian tiket.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Dashboard>
  );
};

export default Transaksi;
