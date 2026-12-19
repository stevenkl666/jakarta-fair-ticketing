import React, { useEffect, useState } from "react";
import Dashboard from "../template/Dashboard";
import axios from "axios";
import { convertToRp } from "../currency";
import ModalMenu from "../components/ModalMenu";

const API = "http://localhost:3100/menu";

const initialData = {
  title: "",
  harga: "",
  stock: "",
  deskripsi: "",
  gambar: "tiket_reguler",
  jadwal: "",
};

const formatTanggal = (tanggal) => {
  if (!tanggal) return "-";

  const date = new Date(`${String(tanggal).substring(0, 10)}T00:00:00`);

  if (Number.isNaN(date.getTime())) return tanggal;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const Menu = () => {
  const [dataMenu, setDataMenu] = useState([]);
  const [modalAdd, setModalAdd] = useState(false);
  const [modalAddUp, setModalAddUp] = useState(false);

  const [data, setData] = useState({ ...initialData });
  const [dataUp, setDataUp] = useState({ ...initialData });

  const [id, setId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  // AMBIL SEMUA DATA TIKET
  const getAllData = async () => {
    try {
      const response = await axios.get(`${API}/`);
      setDataMenu(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data tiket:", error);
      alert("Gagal mengambil data tiket dari server.");
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    getAllData();
  }, []);

  // BUKA MODAL TAMBAH
  const openModalAdd = () => {
    setData({ ...initialData });
    setModalAdd(true);
  };

  // TAMBAH TIKET
  const handleAddMenu = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post(`${API}/create`, {
        ...data,
        harga: Number(data.harga),
        stock: Number(data.stock),
      });

      setModalAdd(false);
      setData({ ...initialData });

      await getAllData();

      alert("Tiket berhasil ditambahkan.");
    } catch (error) {
      console.error("Gagal menambahkan tiket:", error);
      alert(
        error.response?.data?.message ||
          error.response?.data?.msg ||
          "Gagal menambahkan tiket.",
      );
    } finally {
      setLoading(false);
    }
  };

  // AMBIL DATA UNTUK EDIT
  const handleEdit = async (ticketId) => {
    try {
      const response = await axios.get(`${API}/find/${ticketId}`);

      if (!response.data.data) {
        alert("Data tiket tidak ditemukan.");
        return;
      }

      setId(ticketId);

      setDataUp({
        ...response.data.data,
        harga: response.data.data.harga ?? "",
        stock: response.data.data.stock ?? "",
        gambar: response.data.data.gambar || "tiket_reguler",
        jadwal: response.data.data.jadwal
          ? String(response.data.data.jadwal).substring(0, 10)
          : "",
      });

      setModalAddUp(true);
    } catch (error) {
      console.error("Gagal mengambil data tiket:", error);
      alert("Data tiket gagal dimuat.");
    }
  };

  // UPDATE TIKET
  const updateUser = async (e) => {
    e.preventDefault();

    if (!id) return;

    try {
      setLoading(true);

      await axios.put(`${API}/update/${id}`, {
        ...dataUp,
        harga: Number(dataUp.harga),
        stock: Number(dataUp.stock),
      });

      setModalAddUp(false);
      setDataUp({ ...initialData });
      setId(null);

      await getAllData();

      alert("Tiket berhasil diperbarui.");
    } catch (error) {
      console.error("Gagal memperbarui tiket:", error);
      alert(
        error.response?.data?.message ||
          error.response?.data?.msg ||
          "Gagal memperbarui tiket.",
      );
    } finally {
      setLoading(false);
    }
  };

  // HAPUS TIKET
  const handleDelete = async (ticketId) => {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus tiket ini?",
    );

    if (!konfirmasi) return;

    try {
      await axios.delete(`${API}/delete/${ticketId}`);

      await getAllData();

      alert("Tiket berhasil dihapus.");
    } catch (error) {
      console.error("Gagal menghapus tiket:", error);
      alert("Gagal menghapus tiket.");
    }
  };

  // RINGKASAN
  const totalStok = dataMenu.reduce(
    (total, item) => total + Number(item.stock || 0),
    0,
  );

  const tiketHabis = dataMenu.filter((item) => Number(item.stock) <= 0).length;

  return (
    <Dashboard page="/menu">
      {/* MODAL TAMBAH */}
      <ModalMenu
        judul="Tambah Tiket"
        data={data}
        setData={setData}
        onSub={handleAddMenu}
        loading={loading}
        state={{
          modalAdd,
          setModalAdd,
        }}
      />

      {/* MODAL EDIT */}
      <ModalMenu
        judul="Edit Tiket"
        data={dataUp}
        setData={setDataUp}
        onSub={updateUser}
        loading={loading}
        state={{
          modalAdd: modalAddUp,
          setModalAdd: setModalAddUp,
        }}
      />

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-800">
            Manajemen Tiket
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Kelola tiket Jakarta Fair yang tersedia.
          </p>
        </div>

        <button
          onClick={openModalAdd}
          className="rounded-xl bg-pink-600 px-5 py-3 font-semibold text-white transition hover:bg-pink-700"
        >
          + Tambah Tiket
        </button>
      </div>

      {/* RINGKASAN */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Jenis Tiket</p>

          <p className="mt-2 text-2xl font-bold text-pink-600">
            {dataMenu.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Stok Tiket</p>

          <p className="mt-2 text-2xl font-bold text-gray-800">{totalStok}</p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Tiket Habis</p>

          <p className="mt-2 text-2xl font-bold text-red-500">{tiketHabis}</p>
        </div>
      </div>

      {/* TABEL TIKET */}
      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-pink-600 text-xs uppercase text-white">
            <tr>
              <th className="px-5 py-4">No.</th>
              <th className="px-5 py-4">Nama Tiket</th>
              <th className="px-5 py-4">Harga</th>
              <th className="px-5 py-4">Stok</th>
              <th className="px-5 py-4">Tanggal Acara</th>
              <th className="px-5 py-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-gray-700">
            {loadingData ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-5 py-12 text-center text-gray-500"
                >
                  Memuat data tiket...
                </td>
              </tr>
            ) : dataMenu.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-5 py-12 text-center text-gray-500"
                >
                  Belum ada tiket. Silakan tambahkan tiket terlebih dahulu.
                </td>
              </tr>
            ) : (
              dataMenu.map((item, index) => (
                <tr key={item.id} className="transition hover:bg-pink-50/50">
                  <td className="px-5 py-4">{index + 1}</td>

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {item.title}
                  </td>

                  <td className="px-5 py-4 font-semibold text-pink-600">
                    {convertToRp(item.harga)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        Number(item.stock) > 0
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {item.stock}
                    </span>
                  </td>

                  <td className="px-5 py-4">{formatTanggal(item.jadwal)}</td>

                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => handleEdit(item.id)}
                        disabled={loading}
                        className="rounded-lg bg-blue-50 px-3 py-2 font-semibold text-blue-600 transition hover:bg-blue-100 disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={loading}
                        className="rounded-lg bg-red-50 px-3 py-2 font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Dashboard>
  );
};

export default Menu;
