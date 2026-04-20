const PhieuNhap = require('../models/phieunhap.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    PhieuNhap.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaPhieuNhap = req.params.MaPhieuNhap;

    PhieuNhap.getById(MaPhieuNhap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm mới
  create: (req, res) => {
    const data = req.body;

    PhieuNhap.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaPhieuNhap = req.params.MaPhieuNhap;
    const data = req.body;

    PhieuNhap.update(data, MaPhieuNhap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
  updateTongTien: (req, res) => {
    const MaPhieuNhap = req.params.MaPhieuNhap;
    const data = req.body;
    console.log(
      `Received update for TongTien of PhieuNhap ${MaPhieuNhap}:`,
      data,
    ); // Debug log

    PhieuNhap.updateTongTien(data, MaPhieuNhap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
  // 🔹 Xóa
  delete: (req, res) => {
    const MaPhieuNhap = req.params.MaPhieuNhap;

    PhieuNhap.delete(MaPhieuNhap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
