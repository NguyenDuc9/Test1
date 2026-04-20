const ChiTietPhieuXuat = require('../models/chitietphieuxuat.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    ChiTietPhieuXuat.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaCTPX = req.params.MaCTPX;

    ChiTietPhieuXuat.getById(MaCTPX, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo phiếu xuất
  getByPhieuXuat: (req, res) => {
    const MaPhieuXuat = req.params.MaPhieuXuat;

    ChiTietPhieuXuat.getByPhieuXuat(MaPhieuXuat, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;

    ChiTietPhieuXuat.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaCTPX = req.params.MaCTPX;
    const data = req.body;

    ChiTietPhieuXuat.update(data, MaCTPX, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaCTPX = req.params.MaCTPX;

    ChiTietPhieuXuat.delete(MaCTPX, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
