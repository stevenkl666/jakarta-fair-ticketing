import Ticket from "../models/TicketModels.js";

export const getAllTicket = async (req, res) => {
  try {
    const data = await Ticket.findAll();

    res.status(200).json({
      msg: "Berhasil mengambil seluruh data tiket",
      data,
    });
  } catch (err) {
    res.status(500).json({
      msg: err.message,
    });
  }
};

export const getAllTicketById = async (req, res) => {
  try {
    const data = await Ticket.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        msg: "Data tiket tidak ditemukan",
        data: null,
      });
    }

    res.status(200).json({
      msg: "Berhasil mengambil data tiket",
      data,
    });
  } catch (err) {
    res.status(500).json({
      msg: err.message,
    });
  }
};

export const createTicket = async (req, res) => {
  try {
    const { title, harga, deskripsi, gambar, stock, jadwal } = req.body;

    if (
      !title?.trim() ||
      harga === undefined ||
      harga === null ||
      harga === "" ||
      !deskripsi?.trim() ||
      !gambar?.trim() ||
      stock === undefined ||
      stock === null ||
      stock === "" ||
      !jadwal
    ) {
      return res.status(400).json({
        msg: "Pastikan semua data tiket terisi",
      });
    }

    if (
      !Number.isInteger(Number(harga)) ||
      Number(harga) < 0 ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        msg: "Harga dan stok harus berupa angka positif atau nol",
      });
    }

    const newTicket = await Ticket.create({
      title: title.trim(),
      harga: Number(harga),
      deskripsi: deskripsi.trim(),
      gambar: gambar.trim(),
      stock: Number(stock),
      jadwal,
    });

    return res.status(201).json({
      message: "Tiket berhasil dibuat",
      data: newTicket,
    });
  } catch (error) {
    console.error("Create ticket error:", error);

    res.status(500).json({
      msg: "Terjadi kesalahan saat membuat tiket",
      error: error.message,
    });
  }
};

export const updateTicket = async (req, res) => {
  try {
    const { title, harga, deskripsi, gambar, stock, jadwal } = req.body;

    if (
      !title?.trim() ||
      harga === undefined ||
      harga === null ||
      harga === "" ||
      !deskripsi?.trim() ||
      !gambar?.trim() ||
      stock === undefined ||
      stock === null ||
      stock === "" ||
      !jadwal
    ) {
      return res.status(400).json({
        msg: "Pastikan semua data tiket terisi",
      });
    }

    if (
      !Number.isInteger(Number(harga)) ||
      Number(harga) < 0 ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        msg: "Harga dan stok harus berupa angka positif atau nol",
      });
    }

    const [updated] = await Ticket.update(
      {
        title: title.trim(),
        harga: Number(harga),
        deskripsi: deskripsi.trim(),
        gambar: gambar.trim(),
        stock: Number(stock),
        jadwal,
      },
      {
        where: {
          id: req.params.id,
        },
      },
    );

    if (!updated) {
      return res.status(404).json({
        msg: "Tiket tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Tiket berhasil diperbarui",
    });
  } catch (err) {
    res.status(500).json({
      msg: err.message,
    });
  }
};

export const deleteTicket = async (req, res) => {
  try {
    const deleted = await Ticket.destroy({
      where: {
        id: req.params.id,
      },
    });

    if (!deleted) {
      return res.status(404).json({
        msg: "Tiket tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Tiket berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      msg: "Gagal menghapus tiket",
      error: error.message,
    });
  }
};
