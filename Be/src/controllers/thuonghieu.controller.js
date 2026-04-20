const ThuongHieu = require('../models/thuonghieu.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    ThuongHieu.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaThuongHieu = req.params.MaThuongHieu;

    ThuongHieu.getById(MaThuongHieu, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new brand:', data);

    ThuongHieu.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaThuongHieu = req.params.MaThuongHieu;
    const data = req.body;
    console.log(`Received update for brand ${MaThuongHieu}:`, data);

    ThuongHieu.update(data, MaThuongHieu, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaThuongHieu = req.params.MaThuongHieu;
    console.log(`Received request to delete brand ${MaThuongHieu}`);

    ThuongHieu.delete(MaThuongHieu, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
