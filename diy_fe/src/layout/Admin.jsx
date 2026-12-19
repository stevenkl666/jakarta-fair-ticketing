import React, { useEffect, useState } from "react";
import Dashboard from "../template/Dashboard";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import ModalPembeli from "../components/ModalPembeli";

const API = "http://localhost:3100";

const Admin = () => {
  const [data, setData] = useState([]);
  const [idLogin, setIdLogin] = useState(null);
  const [id, setId] = useState();
  const [dataUp, setDataUp] = useState();
  const [modalAdd, setModalAdd] = useState(false);

  const token = localStorage.getItem("token");

  const getAllData = async () => {
    try {
      const response = await axios.get(`${API}/admin/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data admin:", error);
    }
  };

  useEffect(() => {
    if (!token) return;

    try {
      setIdLogin(jwtDecode(token));
      getAllData();
    } catch (error) {
      console.error("Token tidak valid:", error);
    }
  }, []);

  const getDataById = async (adminId) => {
    try {
      const response = await axios.get(`${API}/admin/find/${adminId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDataUp(response.data.data);
    } catch (error) {
      console.error("Gagal mengambil detail admin:", error);
    }
  };

  useEffect(() => {
    if (id) getDataById(id);
  }, [id]);

  const updateUser = async () => {
    try {
      await axios.put(`${API}/admin/update/${id}`, dataUp, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setModalAdd(false);
      await getAllData();
      alert("Data admin berhasil diperbarui!");
    } catch (error) {
      console.error(
        "Gagal memperbarui admin:",
        error.response?.data || error.message,
      );

      alert("Gagal memperbarui data admin.");
    }
  };

  return (
    <Dashboard page="/admin">
      <ModalPembeli
        judul="Edit Data Pribadi"
        data={dataUp}
        onSub={updateUser}
        setData={setDataUp}
        state={{ modalAdd, setModalAdd }}
      />

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Data Administrator
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Kelola informasi akun administrator Jakarta Fair.
          </p>
        </div>

        <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Administrator
              </p>
              <h2 className="mt-2 text-3xl font-bold text-pink-600">
                {data.length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-2xl">
              🛡️
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pink-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-800">Daftar Administrator</h2>
              <p className="mt-1 text-xs text-slate-400">
                Informasi akun administrator yang terdaftar
              </p>
            </div>

            <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
              {data.length} Admin
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-pink-600 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-6 py-4">Nomor</th>
                  <th className="px-6 py-4">Nama Admin</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {data.length > 0 ? (
                  data.map((e, i) => {
                    const isCurrentAdmin =
                      Number(e.id) === Number(idLogin?.adminId);

                    return (
                      <tr
                        key={e.id || i}
                        className="transition hover:bg-pink-50/50"
                      >
                        <td className="px-6 py-4 font-semibold text-slate-500">
                          {i + 1}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-100 font-bold text-pink-600">
                              {e.nama?.charAt(0)?.toUpperCase() || "A"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-700">
                                {e.nama}
                              </p>

                              {isCurrentAdmin && (
                                <span className="text-[10px] font-semibold uppercase tracking-wide text-pink-600">
                                  Akun Anda
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-slate-500">{e.email}</td>

                        <td className="px-6 py-4 text-center">
                          {isCurrentAdmin ? (
                            <button
                              onClick={() => {
                                setId(e.id);
                                setModalAdd(true);
                              }}
                              className="rounded-lg bg-pink-50 px-4 py-2 text-xs font-semibold text-pink-600 transition hover:bg-pink-100"
                            >
                              Edit Profil
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-12 text-center text-slate-400"
                    >
                      Belum ada data administrator.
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

export default Admin;
