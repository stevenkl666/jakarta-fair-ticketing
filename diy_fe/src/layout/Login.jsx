import React, { useState } from "react";
import FormAcces from "../template/FormAcces";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [err, setErr] = useState("");

  const Auth = async () => {
    setErr("");

    try {
      const response = await axios.post(
        "http://localhost:3100/admin/login",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      localStorage.setItem("token", response.data.accessToken);
      navigate("/menu");
    } catch (error) {
      setErr(
        error.response?.data?.msg ||
          "Login gagal. Periksa email dan password kamu.",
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
    <FormAcces tipe="login" sub={Auth} err={err}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          Auth();
        }}
        className="space-y-5"
      >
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
            placeholder="Masukkan email kamu"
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
            placeholder="Masukkan password kamu"
          />
        </div>

        <button type="submit" className="hidden">
          Login
        </button>
      </form>
    </FormAcces>
  );
};

export default Login;
