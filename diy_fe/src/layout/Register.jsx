import React, { useState } from "react";
import FormAcces from "../template/FormAcces";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
    nama: "",
  });

  const [err, setErr] = useState("");

  const handleRegister = async () => {
    setErr("");

    try {
      await axios.post("http://localhost:3100/admin/register", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      navigate("/login");
    } catch (error) {
      setErr(
        error.response?.data?.msg || "Pendaftaran gagal. Silakan coba kembali.",
      );
    }
  };

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <FormAcces tipe="register" sub={handleRegister} err={err}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister();
        }}
        className="space-y-5"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Nama Lengkap
          </label>

          <input
            name="nama"
            type="text"
            required
            value={data.nama}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
            placeholder="Masukkan nama lengkap"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email
          </label>

          <input
            name="email"
            type="email"
            required
            value={data.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
            placeholder="Masukkan email"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>

          <input
            name="password"
            type="password"
            required
            value={data.password}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-100"
            placeholder="Buat password"
          />
        </div>

        <button type="submit" className="hidden">
          Register
        </button>
      </form>
    </FormAcces>
  );
};

export default Register;
