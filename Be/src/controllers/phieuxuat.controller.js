const PhieuXuat = require('../models/phieuxuat.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    PhieuXuat.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaPhieuXuat = req.params.MaPhieuXuat;

    PhieuXuat.getById(MaPhieuXuat, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;

    PhieuXuat.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaPhieuXuat = req.params.MaPhieuXuat;
    const data = req.body;

    PhieuXuat.update(data, MaPhieuXuat, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaPhieuXuat = req.params.MaPhieuXuat;

    PhieuXuat.delete(MaPhieuXuat, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
