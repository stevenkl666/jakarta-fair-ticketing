import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaGaugeHigh,
  FaTicket,
  FaUsers,
  FaUserShield,
  FaReceipt,
  FaBars,
  FaXmark,
  FaUser,
  FaRightFromBracket,
  FaChevronDown,
} from "react-icons/fa6";

const menuItems = [
  { nama: "Dashboard", link: "/dashboard", icon: <FaGaugeHigh /> },
  { nama: "Daftar Tiket", link: "/menu", icon: <FaTicket /> },
  { nama: "Data Pembeli", link: "/pembeli", icon: <FaUsers /> },
  { nama: "Data Admin", link: "/admin", icon: <FaUserShield /> },
  { nama: "Transaksi", link: "/transaksi", icon: <FaReceipt /> },
];

const Dashboard = ({ children, page }) => {
  const navigate = useNavigate();
  const [decode, setDecode] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      setDecode(jwtDecode(token));
    } catch (error) {
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const currentMenu = menuItems.find((item) => item.link === page);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-xl transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-pink-100 px-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-pink-600">
              JAKARTA FAIR
            </h1>
            <p className="text-[10px] font-semibold tracking-[3px] text-slate-400">
              ADMINISTRATION PANEL
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-pink-50 lg:hidden"
          >
            <FaXmark />
          </button>
        </div>

        <div className="px-5 pt-7">
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.link}
                to={item.link}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-pink-600 text-white shadow-lg shadow-pink-200"
                      : "text-slate-500 hover:bg-pink-50 hover:text-pink-600"
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                {item.nama}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-5">
          <div className="rounded-2xl bg-pink-50 p-4">
            <p className="text-xs font-bold text-pink-700">
              Jakarta Fair Admin
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Kelola tiket dan pantau aktivitas penjualan.
            </p>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="min-h-screen lg:ml-72">
        {/* HEADER */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/95 px-5 shadow-sm backdrop-blur sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-pink-50 lg:hidden"
            >
              <FaBars />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {currentMenu?.nama || "Dashboard"}
              </h2>
              <p className="hidden text-xs text-slate-400 sm:block">
                Jakarta Fair • Administration
              </p>
            </div>
          </div>

          {/* PROFILE */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-pink-50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                <FaUser />
              </div>

              <div className="hidden text-left sm:block">
                <p className="max-w-36 truncate text-sm font-bold text-slate-700">
                  {decode?.nama || "Administrator"}
                </p>
                <p className="text-xs text-slate-400">Administrator</p>
              </div>

              <FaChevronDown className="hidden text-xs text-slate-400 sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
                <p className="text-sm font-bold text-slate-800">
                  {decode?.nama || "Administrator"}
                </p>
                <p className="mt-1 break-all text-xs text-slate-500">
                  {decode?.email || "-"}
                </p>

                <div className="my-3 border-t border-slate-100" />

                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                >
                  <FaRightFromBracket />
                  Keluar dari akun
                </button>
              </div>
            )}
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
};

export default Dashboard;
