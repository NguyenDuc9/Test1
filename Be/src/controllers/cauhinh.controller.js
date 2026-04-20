const CauHinh = require('../models/cauhinh.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    CauHinh.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaCauHinh = req.params.MaCauHinh;

    CauHinh.getById(MaCauHinh, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaSanPham
  getByMaSanPham: (req, res) => {
    const MaSanPham = req.params.MaSanPham;

    CauHinh.getByMaSanPham(MaSanPham, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new config:', data);

    CauHinh.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaCauHinh = req.params.MaCauHinh;
    const data = req.body;
    console.log(`Received update for config ${MaCauHinh}:`, data);

    CauHinh.update(data, MaCauHinh, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaCauHinh = req.params.MaCauHinh;
    console.log(`Received request to delete config ${MaCauHinh}`);

    CauHinh.delete(MaCauHinh, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
