const SanPham_KhuyenMai = require('../models/sanpham_khuyenmai.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    SanPham_KhuyenMai.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const Ma = req.params.Ma;

    SanPham_KhuyenMai.getById(Ma, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaSanPham
  getByMaSanPham: (req, res) => {
    const MaSanPham = req.params.MaSanPham;

    SanPham_KhuyenMai.getByMaSanPham(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaKhuyenMai
  getByMaKhuyenMai: (req, res) => {
    const MaKhuyenMai = req.params.MaKhuyenMai;

    SanPham_KhuyenMai.getByMaKhuyenMai(MaKhuyenMai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy khuyến mãi đang hoạt động của sản phẩm
  getActiveByMaSanPham: (req, res) => {
    const MaSanPham = req.params.MaSanPham;

    SanPham_KhuyenMai.getActiveByMaSanPham(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new product promotion:', data);

    SanPham_KhuyenMai.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const Ma = req.params.Ma;
    console.log(`Received request to delete product promotion ${Ma}`);

    SanPham_KhuyenMai.delete(Ma, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa theo MaSanPham
  deleteByMaSanPham: (req, res) => {
    const MaSanPham = req.params.MaSanPham;
    console.log(
      `Received request to delete all promotions for product ${MaSanPham}`,
    );

    SanPham_KhuyenMai.deleteByMaSanPham(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
