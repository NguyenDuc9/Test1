const GioHang = require('../models/giohang.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    GioHang.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaGioHang = req.params.MaGioHang;

    GioHang.getById(MaGioHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaNguoiDung
  getByMaNguoiDung: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;

    GioHang.getByMaNguoiDung(MaNguoiDung, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new cart:', data);

    GioHang.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaGioHang = req.params.MaGioHang;
    const data = req.body;
    console.log(`Received update for cart ${MaGioHang}:`, data);

    GioHang.update(data, MaGioHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaGioHang = req.params.MaGioHang;
    console.log(`Received request to delete cart ${MaGioHang}`);

    GioHang.delete(MaGioHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
