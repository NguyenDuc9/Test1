const DanhMuc = require('../models/danhmuc.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    DanhMuc.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaDanhMuc = req.params.MaDanhMuc;

    DanhMuc.getById(MaDanhMuc, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;

    DanhMuc.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaDanhMuc = req.params.MaDanhMuc;
    const data = req.body;

    DanhMuc.update(data, MaDanhMuc, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaDanhMuc = req.params.MaDanhMuc;

    DanhMuc.delete(MaDanhMuc, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
