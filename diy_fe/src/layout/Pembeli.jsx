import React, { useEffect, useState } from "react";
import Dashboard from "../template/Dashboard";
import axios from "axios";
import ModalPembeli from "../components/ModalPembeli";

const API = "http://localhost:3100";

const Pembeli = () => {
  const [data, setData] = useState([]);
  const [id, setId] = useState();
  const [dataUp, setDataUp] = useState();
  const [modalAdd, setModalAdd] = useState(false);

  const getAllData = async () => {
    try {
      const response = await axios.get(`${API}/pembeli/`);
      setData(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data pembeli:", error);
    }
  };

  useEffect(() => {
    getAllData();
  }, []);

  const getDataById = async () => {
    try {
      const response = await axios.get(`${API}/pembeli/find/${id}`);
      setDataUp(response.data.data);
    } catch (error) {
      console.error("Gagal mengambil detail pembeli:", error);
    }
  };

  useEffect(() => {
    if (id) getDataById();
  }, [id]);

  const updateUser = async () => {
    try {
      await axios.put(`${API}/pembeli/update/${id}`, dataUp);
      setModalAdd(false);
      await getAllData();
    } catch (error) {
      console.error("Gagal memperbarui pembeli:", error);
    }
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus data pembeli ini?",
    );

    if (!konfirmasi) return;

    try {
      await axios.delete(`${API}/pembeli/delete/${id}`);
      alert("Pembeli berhasil dihapus!");
      await getAllData();
    } catch (error) {
      console.error(
        "Gagal menghapus pembeli:",
        error.response?.data || error.message,
      );
      alert("Gagal menghapus pembeli.");
    }
  };

  return (
    <Dashboard page="/pembeli">
      <ModalPembeli
        judul="Edit Data Pembeli"
        data={dataUp}
        onSub={updateUser}
        setData={setDataUp}
        state={{ modalAdd, setModalAdd }}
      />

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Data Pembeli</h1>
          <p className="mt-1 text-sm text-slate-500">
            Informasi seluruh pengguna yang terdaftar sebagai pembeli tiket.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Pembeli
                </p>
                <h2 className="mt-2 text-3xl font-bold text-pink-600">
                  {data.length}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-xl text-pink-600">
                <i className="fa-solid fa-users" />
                <span>👥</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pink-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-800">Daftar Pembeli</h2>
              <p className="mt-1 text-xs text-slate-400">
                Data akun pembeli Jakarta Fair
              </p>
            </div>
            <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
              {data.length} Pembeli
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-pink-600 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-6 py-4">Nomor</th>
                  <th className="px-6 py-4">Nama Pembeli</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4 text-center">Action</th>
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
                        {e.nama}
                      </td>
                      <td className="px-6 py-4 text-slate-500">{e.email}</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="rounded-lg bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-12 text-center text-slate-400"
                    >
                      Belum ada data pembeli.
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

export default Pembeli;
