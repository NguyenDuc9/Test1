const NhaCungCap = require('../models/nhacungcap.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    NhaCungCap.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaNhaCungCap = req.params.MaNhaCungCap;

    NhaCungCap.getById(MaNhaCungCap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;

    NhaCungCap.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaNhaCungCap = req.params.MaNhaCungCap;
    const data = req.body;

    NhaCungCap.update(data, MaNhaCungCap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaNhaCungCap = req.params.MaNhaCungCap;

    NhaCungCap.delete(MaNhaCungCap, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
