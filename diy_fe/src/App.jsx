import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Login from "./layout/Login";
import Register from "./layout/Register";
import Menu from "./layout/Menu";
import Pembeli from "./layout/Pembeli";
import Admin from "./layout/Admin";
import Transaksi from "./layout/Transaksi";
import LandingPage from "./layout/LandingPage";
import DashboardHome from "./layout/DashboardHome";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN */}
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/pembeli" element={<Pembeli />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/transaksi" element={<Transaksi />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
