const ChiTietDonHang = require('../models/chitietdonhang.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    ChiTietDonHang.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaChiTiet = req.params.MaChiTiet;

    ChiTietDonHang.getById(MaChiTiet, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaDonHang
  getByMaDonHang: (req, res) => {
    const MaDonHang = req.params.MaDonHang;

    ChiTietDonHang.getByMaDonHang(MaDonHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new order detail:', data);

    ChiTietDonHang.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm nhiều
  createMultiple: (req, res) => {
    const items = req.body;
    console.log('Received data for multiple order details:', items);

    ChiTietDonHang.createMultiple(items, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaChiTiet = req.params.MaChiTiet;
    const data = req.body;
    console.log(`Received update for order detail ${MaChiTiet}:`, data);

    ChiTietDonHang.update(data, MaChiTiet, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaChiTiet = req.params.MaChiTiet;
    console.log(`Received request to delete order detail ${MaChiTiet}`);

    ChiTietDonHang.delete(MaChiTiet, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
