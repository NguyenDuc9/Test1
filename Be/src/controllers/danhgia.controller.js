const DanhGia = require('../models/danhgia.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    DanhGia.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaDanhGia = req.params.MaDanhGia;

    DanhGia.getById(MaDanhGia, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaSanPham
  getByMaSanPham: (req, res) => {
    const MaSanPham = req.params.MaSanPham;

    DanhGia.getByMaSanPham(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaNguoiDung
  getByMaNguoiDung: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;

    DanhGia.getByMaNguoiDung(MaNguoiDung, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy trung bình số sao
  getAverageRating: (req, res) => {
    const MaSanPham = req.params.MaSanPham;

    DanhGia.getAverageRating(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new review:', data);

    // Validate
    if (!data.MaNguoiDung || !data.MaSanPham || !data.SoSao) {
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
    }

    if (data.SoSao < 1 || data.SoSao > 5) {
      return res.status(400).json({ message: 'Số sao phải từ 1 đến 5' });
    }

    DanhGia.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaDanhGia = req.params.MaDanhGia;
    const data = req.body;
    console.log(`Received update for review ${MaDanhGia}:`, data);

    DanhGia.update(data, MaDanhGia, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaDanhGia = req.params.MaDanhGia;
    console.log(`Received request to delete review ${MaDanhGia}`);

    DanhGia.delete(MaDanhGia, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
