import Navbar from "../landingPage/Navbar";
import Main1 from "../landingPage/Main1";
import MenuList from "../landingPage/MenuList";
import Footer from "../landingPage/Footer";

import axios from "axios";
import React, { useEffect, useState } from "react";

import { convertToRp } from "../currency";
import { FaTicketAlt } from "react-icons/fa";

import ModalPembeli from "../components/ModalPembeli";
import ModalAddTran from "../components/ModalAddTran";
import Popup from "../components/Popup";

// GAMBAR TIKET
import tiketReguler from "../images/tiket_reguler.png";
import tiketVip from "../images/tiket_vip.png";
import tiketFamily from "../images/tiket_family.png";

// PEMILIHAN GAMBAR BERDASARKAN NAMA TIKET
const getGambarTiket = (namaTiket = "") => {
  const nama = String(namaTiket).toLowerCase();

  if (nama.includes("vip")) {
    return tiketVip;
  }

  if (nama.includes("family") || nama.includes("keluarga")) {
    return tiketFamily;
  }

  if (nama.includes("reguler") || nama.includes("regular")) {
    return tiketReguler;
  }

  return tiketReguler;
};

const LandingPage = () => {
  const [dataMenu, setDataMenu] = useState([]);

  // MENGAMBIL DATA TIKET DARI BACKEND
  const getAllData = async () => {
    try {
      const response = await axios.get("http://localhost:3100/menu/");
      return response.data.data || [];
    } catch (error) {
      console.error("Gagal mengambil data tiket:", error);
      return [];
    }
  };

  useEffect(() => {
    getAllData().then((result) => setDataMenu(result));
  }, []);

  // REGISTER DAN LOGIN
  const [dataAdd, setDataAdd] = useState({
    nama: "",
    email: "",
    password: "",
  });

  const [modalAdd, setModalAdd] = useState(false);
  const [modalLog, setModalLog] = useState(false);

  const handleAddMenu = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3100/pembeli/create",
        dataAdd,
      );

      localStorage.setItem("dataku", JSON.stringify(response.data.data));
      window.location.href = "/";
    } catch (error) {
      console.error(
        "Register gagal:",
        error.response?.data?.msg || error.message,
      );
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3100/pembeli/login",
        dataAdd,
      );

      localStorage.setItem("dataku", JSON.stringify(response.data.data));
      window.location.href = "/";
    } catch (error) {
      console.error("Login gagal:", error.response?.data?.msg || error.message);
    }
  };

  // PEMBELIAN TIKET
  const [dataTr, setDataTr] = useState({
    jumlah_barang: 0,
    total_harga: 0,
    TicketId: 0,
  });

  const [modalBeli, setModalBeli] = useState(false);
  const [hargaMenu, setHargaMenu] = useState(0);
  const [idMenu, setIdMenu] = useState(0);
  const [idStock, setStock] = useState(0);
  const [dataB, setDataB] = useState({});

  const dataku = localStorage.getItem("dataku");

  function handleBeli(e) {
    if (!dataku) {
      alert("Silakan login atau daftar terlebih dahulu.");
      return;
    }

    setDataB(e);
    setStock(e.stock);
    setIdMenu(e.id);
    setHargaMenu(e.harga);
    setModalBeli(true);
  }

  // CART
  const [idCart, setIdCart] = useState(0);
  const [totalHarga, setTotalHarga] = useState(0);
  const [modalAprove, setModalAprove] = useState(false);

  const handleAddCart = async (e) => {
    if (dataTr.jumlah_barang > idStock) {
      setModalBeli(false);
      return alert("Jumlah tiket melebihi stok yang tersedia.");
    }

    try {
      const response = await axios.post("http://localhost:3100/cart/create", {
        ...dataTr,
        TicketId: idMenu,
      });

      setIdCart(response.data.data.id);
      setTotalHarga(response.data.data.total_harga);
      setModalBeli(false);
      setModalAprove(true);
    } catch (error) {
      console.error(
        "Gagal menambahkan cart:",
        error.response?.data?.msg || error.message,
      );
    }
  };

  // KONFIRMASI TRANSAKSI
  async function handlePesan() {
    const id = localStorage.getItem("dataku");

    if (!id) {
      alert("Silakan login terlebih dahulu.");
      return;
    }

    const parseId = JSON.parse(id);

    try {
      await axios.post("http://localhost:3100/transaksi/create", {
        total_harga: totalHarga,
        status: true,
        tanggal_pembelian: new Date(),
        CartId: idCart,
        PembeliId: parseId.id,
      });

      await axios.put("http://localhost:3100/menu/update/" + dataB.id, {
        ...dataB,
        stock: dataB.stock - dataTr.jumlah_barang,
      });

      window.location.href = "/";
    } catch (error) {
      console.error(
        "Transaksi gagal:",
        error.response?.data?.msg || error.message,
      );
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <Main1 setModalAdd={setModalAdd} setModalLog={setModalLog} />

      {/* SEJARAH JAKARTA FAIR */}
      <MenuList />

      {/* MODAL REGISTER */}
      <ModalPembeli
        judul="Register"
        data={dataAdd}
        onSub={handleAddMenu}
        setData={setDataAdd}
        state={{
          modalAdd,
          setModalAdd,
        }}
      />

      {/* MODAL LOGIN */}
      <ModalPembeli
        judul="Login"
        data={dataAdd}
        onSub={handleLogin}
        setData={setDataAdd}
        state={{
          modalAdd: modalLog,
          setModalAdd: setModalLog,
        }}
      />

      {/* MODAL PEMBELIAN */}
      <ModalAddTran
        judul="Pembelian"
        data={dataTr}
        harga={hargaMenu}
        setData={setDataTr}
        onSub={handleAddCart}
        state={{
          modalAdd: modalBeli,
          setModalAdd: setModalBeli,
        }}
      />

      {/* POPUP KONFIRMASI */}
      {modalAprove && <Popup onSub={handlePesan} />}

      {/* KATALOG TIKET */}
      <section
        id="tiket"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
      >
        {/* HEADER KATALOG */}
        <div className="mb-9 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-pink-600 sm:text-sm">
              Explore Our Tickets
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
              Pilihan Tiket
              <span className="text-pink-600"> Jakarta Fair</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              Pilih tiket favoritmu dan nikmati berbagai pengalaman menarik
              bersama Jakarta Fair.
            </p>
          </div>

          <div className="w-fit rounded-2xl border border-pink-100 bg-pink-50 px-5 py-3 sm:px-6 sm:py-4">
            <p className="text-xs text-gray-500 sm:text-sm">Pilihan tersedia</p>

            <p className="mt-1 text-xl font-extrabold text-pink-600 sm:text-2xl">
              {dataMenu.length} Tiket
            </p>
          </div>
        </div>

        {/* DAFTAR TIKET */}
        {dataMenu.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 px-5 py-14 text-center sm:py-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pink-50 text-2xl text-pink-600">
              <FaTicketAlt />
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-800 sm:text-xl">
              Belum ada tiket tersedia
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Silakan coba kembali nanti.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-8">
            {dataMenu.map((e) => (
              <article
                key={e.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100/70 sm:rounded-3xl"
              >
                {/* GAMBAR TIKET */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 sm:aspect-[16/9]">
                  <img
                    src={getGambarTiket(e.title)}
                    alt={`Gambar ${e.title || "Tiket Jakarta Fair"}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-extrabold tracking-wide text-pink-600 shadow sm:left-4 sm:top-4 sm:text-xs">
                    JAKARTA FAIR
                  </span>

                  {e.stock <= 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <span className="rounded-full bg-white px-5 py-2 text-sm font-extrabold text-red-600">
                        TIKET HABIS
                      </span>
                    </div>
                  )}
                </div>

                {/* INFORMASI TIKET */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                    {e.title}
                  </h3>

                  <p className="mt-3 min-h-[60px] text-sm leading-6 text-gray-500">
                    {e.deskripsi
                      ? `${e.deskripsi.substring(0, 120)}${
                          e.deskripsi.length > 120 ? "..." : ""
                        }`
                      : "Nikmati pengalaman menarik bersama Jakarta Fair."}
                  </p>

                  {/* HARGA DAN STOK */}
                  <div className="mt-auto">
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-gray-100 pt-5">
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">Harga tiket</p>

                        <p className="mt-1 break-words text-base font-extrabold text-pink-600 sm:text-lg">
                          {convertToRp(e.harga)}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-xs text-gray-400">Stok tersedia</p>

                        <p
                          className={`mt-1 font-bold ${
                            e.stock <= 0 ? "text-red-500" : "text-gray-800"
                          }`}
                        >
                          {e.stock}
                        </p>
                      </div>
                    </div>

                    {/* TOMBOL BELI */}
                    <button
                      onClick={() => handleBeli(e)}
                      disabled={e.stock <= 0}
                      className="mt-5 min-h-12 w-full rounded-xl bg-pink-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-700 hover:shadow-lg hover:shadow-pink-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none"
                    >
                      {e.stock <= 0 ? "Tiket Habis" : "Beli Tiket Sekarang"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default LandingPage;
