const KhuyenMai = require('../models/khuyenmai.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    KhuyenMai.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaKhuyenMai = req.params.MaKhuyenMai;

    KhuyenMai.getById(MaKhuyenMai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy khuyến mãi đang hoạt động
  getActive: (req, res) => {
    KhuyenMai.getActive((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new promotion:', data);

    KhuyenMai.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaKhuyenMai = req.params.MaKhuyenMai;
    const data = req.body;
    console.log(`Received update for promotion ${MaKhuyenMai}:`, data);

    KhuyenMai.update(data, MaKhuyenMai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaKhuyenMai = req.params.MaKhuyenMai;
    console.log(`Received request to delete promotion ${MaKhuyenMai}`);

    KhuyenMai.delete(MaKhuyenMai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật trạng thái
  updateTrangThai: (req, res) => {
    const MaKhuyenMai = req.params.MaKhuyenMai;
    const { TrangThai } = req.body;

    if (TrangThai === undefined) {
      return res
        .status(400)
        .json({ message: 'Trạng thái không được để trống' });
    }

    KhuyenMai.updateTrangThai(MaKhuyenMai, TrangThai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
