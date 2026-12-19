import express from "express";
import cors from "cors";
import "dotenv/config";
import db from "./utils/connection.js";
import "./models/indexModels.js";
import RouterAdmin from "./router/AdminRouter.js";
import RouterPembeli from "./router/PembeliRouter.js";
import RouterCart from "./router/CartRouter.js";
import RouterTicket from "./router/TicketRouter.js";
import RouterTransaksi from "./router/TransaksiRouter.js";

const app = express();
const port = process.env.PORT || 3100;

app.use(
  cors({
    credentials: true,
  }),
);

app.use(express.json());

app.use("/admin", RouterAdmin);
app.use("/pembeli", RouterPembeli);
app.use("/menu", RouterTicket);
app.use("/cart", RouterCart);
app.use("/transaksi", RouterTransaksi);

const startServer = async () => {
  try {
    // Memeriksa koneksi database
    await db.authenticate();
    console.log("Koneksi database berhasil");

    // Membuat tabel yang belum tersedia
    await db.sync();
    console.log("Sinkronisasi database berhasil");

    // Menjalankan Express
    app.listen(port, () => {
      console.log(`Aplikasi berjalan di http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Gagal menjalankan backend:", err.message);
  }
};

startServer();
