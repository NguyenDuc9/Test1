const SanPham = require('../models/sanpham.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    SanPham.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaSanPham = req.params.MaSanPham;

    SanPham.getById(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new product:', data); // Debug log

    SanPham.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaSanPham = req.params.MaSanPham;
    const data = req.body;
    console.log(`Received update for product ${MaSanPham}:`, data); // Debug log

    SanPham.update(data, MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaSanPham = req.params.MaSanPham;
    console.log(`Received request to delete product ${MaSanPham}`); // Debug log

    SanPham.delete(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
