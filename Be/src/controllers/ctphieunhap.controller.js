const ChiTietPhieuNhap = require('../models/chitietphieunhap.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    ChiTietPhieuNhap.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaCTPN = req.params.MaCTPN;

    ChiTietPhieuNhap.getById(MaCTPN, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo phiếu nhập
  getByPhieuNhap: (req, res) => {
    const MaPhieuNhap = req.params.MaPhieuNhap;

    ChiTietPhieuNhap.getByPhieuNhap(MaPhieuNhap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;

    ChiTietPhieuNhap.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaCTPN = req.params.MaCTPN;
    const data = req.body;
    console.log(`Received update for ChiTietPhieuNhap ${MaCTPN}:`, data); // Debug log

    ChiTietPhieuNhap.update(data, MaCTPN, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaCTPN = req.params.MaCTPN;

    ChiTietPhieuNhap.delete(MaCTPN, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
