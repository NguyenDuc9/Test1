const NguoiDung = require('../models/nguoidung.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    NguoiDung.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;

    NguoiDung.getById(MaNguoiDung, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new user:', data);

    NguoiDung.create(data, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;
    const data = req.body;
    console.log(`Received update for user ${MaNguoiDung}:`, data);

    NguoiDung.update(data, MaNguoiDung, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;
    console.log(`Received request to delete user ${MaNguoiDung}`);

    NguoiDung.delete(MaNguoiDung, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Đổi mật khẩu
  changePassword: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;
    const { MatKhauMoi } = req.body;

    if (!MatKhauMoi) {
      return res
        .status(400)
        .json({ message: 'Mật khẩu mới không được để trống' });
    }

    NguoiDung.changePassword(MaNguoiDung, MatKhauMoi, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
