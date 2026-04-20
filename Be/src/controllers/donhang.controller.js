const DonHang = require('../models/donhang.model');
const ChiTietDonHang = require('../models/chitietdonhang.model');
const SanPham = require('../models/sanpham.model');
const GioHang = require('../models/giohang.model');
const ChiTietGioHang = require('../models/chitietgiohang.model');

module.exports = {
  // 🔹 Lấy tất cả
  getAll: (req, res) => {
    DonHang.getAll((err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo ID
  getById: (req, res) => {
    const MaDonHang = req.params.MaDonHang;

    DonHang.getById(MaDonHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo MaNguoiDung
  getByMaNguoiDung: (req, res) => {
    const MaNguoiDung = req.params.MaNguoiDung;

    DonHang.getByMaNguoiDung(MaNguoiDung, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Lấy theo trạng thái
  getByTrangThai: (req, res) => {
    const TrangThai = req.params.TrangThai;

    DonHang.getByTrangThai(TrangThai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Thêm đơn hàng (từ giỏ hàng)
  create: (req, res) => {
    const data = req.body;
    console.log('Received data for new order:', data);

    // Tạo đơn hàng
    DonHang.create(data, (err, result) => {
      if (err) return res.send(err);

      const MaDonHang = result.insertId;

      // Nếu có danh sách sản phẩm, thêm vào ChiTietDonHang
      if (data.items && data.items.length > 0) {
        const items = data.items.map((item) => ({
          MaDonHang: MaDonHang,
          MaSanPham: item.MaSanPham,
          SoLuong: item.SoLuong,
          DonGia: item.DonGia,
        }));

        ChiTietDonHang.createMultiple(items, (err, ctResult) => {
          if (err) return res.send(err);

          // Cập nhật số lượng tồn
          data.items.forEach((item) => {
            SanPham.getById(item.MaSanPham, (err, sp) => {
              if (sp && sp.length > 0) {
                const newSoLuong = sp[0].SoLuongTon - item.SoLuong;
                SanPham.update(
                  { SoLuongTon: newSoLuong },
                  item.MaSanPham,
                  (err, result) => {},
                );
              }
            });
          });

          res.send({ MaDonHang, ...result });
        });
      } else {
        res.send(result);
      }
    });
  },

  // 🔹 Cập nhật
  update: (req, res) => {
    const MaDonHang = req.params.MaDonHang;
    const data = req.body;
    console.log(`Received update for order ${MaDonHang}:`, data);

    DonHang.update(data, MaDonHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Cập nhật trạng thái
  updateTrangThai: (req, res) => {
    const MaDonHang = req.params.MaDonHang;
    const { TrangThai } = req.body;

    if (!TrangThai) {
      return res
        .status(400)
        .json({ message: 'Trạng thái không được để trống' });
    }

    DonHang.updateTrangThai(MaDonHang, TrangThai, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },

  // 🔹 Xóa
  delete: (req, res) => {
    const MaDonHang = req.params.MaDonHang;
    console.log(`Received request to delete order ${MaDonHang}`);

    // Xóa chi tiết trước
    ChiTietDonHang.deleteByMaDonHang(MaDonHang, (err, result) => {
      if (err) return res.send(err);

      DonHang.delete(MaDonHang, (err, result) => {
        if (err) return res.send(err);
        res.send(result);
      });
    });
  },

  // 🔹 Lấy chi tiết đơn hàng
  getChiTiet: (req, res) => {
    const MaDonHang = req.params.MaDonHang;

    ChiTietDonHang.getByMaDonHang(MaDonHang, (err, result) => {
      if (err) return res.send(err);
      res.send(result);
    });
  },
};
