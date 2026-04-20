const ChiTietGioHang = require('../models/chitietgiohang.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    ChiTietGioHang.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaChiTiet = req.params.MaChiTiet;

    ChiTietGioHang.getById(MaChiTiet, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaGioHang
  getByMaGioHang: (req, res) => {
    const MaGioHang = req.params.MaGioHang;

    ChiTietGioHang.getByMaGioHang(MaGioHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new cart item:', data);

    // Kiểm tra xem sản phẩm đã có trong giỏ chưa
    if (data.MaGioHang && data.MaSanPham) {
      ChiTietGioHang.getByGioHangAndSanPham(
        data.MaGioHang,
        data.MaSanPham,
        (err, existing) => {
          if (err) return res.send(err);

          if (existing && existing.length > 0) {
            // Nếu đã có, cập nhật số lượng
            const newSoLuong = existing[0].SoLuong + (data.SoLuong || 1);
            ChiTietGioHang.updateSoLuong(
              data.MaGioHang,
              data.MaSanPham,
              newSoLuong,
              (err, result) => {
                if (err) return res.send(err);
                res.send(result);
              },
            );
          } else {
            // Nếu chưa có, thêm mới
            ChiTietGioHang.create(data, (err, result) => {
              if (err) return res.send(err);
              res.send(result);
            });
          }
        },
      );
    } else {
      ChiTietGioHang.create(data, (err, result) => {
        if (err) return res.send(err);
        res.send(result);
      });
    }
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaChiTiet = req.params.MaChiTiet;
    const data = req.body;
    console.log(`Received update for cart item ${MaChiTiet}:`, data);

    ChiTietGioHang.update(data, MaChiTiet, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật số lượng
  updateSoLuong: (req, res) => {
    const MaGioHang = req.params.MaGioHang;
    const MaSanPham = req.params.MaSanPham;
    const { SoLuong } = req.body;

    if (SoLuong === undefined) {
      return res.status(400).json({ message: 'Số lượng không được để trống' });
    }

    ChiTietGioHang.updateSoLuong(
      MaGioHang,
      MaSanPham,
      SoLuong,
      (err, result) => {
        if (err) return res.send(err);
        res.send(result);
      },
    );
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaChiTiet = req.params.MaChiTiet;
    console.log(`Received request to delete cart item ${MaChiTiet}`);

    ChiTietGioHang.delete(MaChiTiet, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa tất cả theo MaGioHang
  deleteByMaGioHang: (req, res) => {
    const MaGioHang = req.params.MaGioHang;
    console.log(
      `Received request to delete all cart items for cart ${MaGioHang}`,
    );

    ChiTietGioHang.deleteByMaGioHang(MaGioHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
