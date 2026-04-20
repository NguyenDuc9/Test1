const db = require('../common/common');

const DonHang = function (data) {
  this.MaDonHang = data.MaDonHang;
  this.MaNguoiDung = data.MaNguoiDung;
  this.HoTenNguoiNhan = data.HoTenNguoiNhan;
  this.SoDienThoai = data.SoDienThoai;
  this.DiaChi = data.DiaChi;
  this.TongTien = data.TongTien;
  this.TrangThai = data.TrangThai;
  this.NgayDat = data.NgayDat;
};

module.exports = DonHang;

// 🔹 Lấy tất cả
DonHang.getAll = (callback) => {
  const sql = 'SELECT * FROM DonHang ORDER BY NgayDat DESC';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
DonHang.getById = (MaDonHang, callback) => {
  const sql = 'SELECT * FROM DonHang WHERE MaDonHang = ?';
  db.query(sql, [MaDonHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaNguoiDung
DonHang.getByMaNguoiDung = (MaNguoiDung, callback) => {
  const sql =
    'SELECT * FROM DonHang WHERE MaNguoiDung = ? ORDER BY NgayDat DESC';
  db.query(sql, [MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo trạng thái
DonHang.getByTrangThai = (TrangThai, callback) => {
  const sql = 'SELECT * FROM DonHang WHERE TrangThai = ? ORDER BY NgayDat DESC';
  db.query(sql, [TrangThai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
DonHang.create = (data, callback) => {
  const sql = 'INSERT INTO DonHang SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
DonHang.update = (data, MaDonHang, callback) => {
  const sql = 'UPDATE DonHang SET ? WHERE MaDonHang = ?';
  db.query(sql, [data, MaDonHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật trạng thái
DonHang.updateTrangThai = (MaDonHang, TrangThai, callback) => {
  const sql = 'UPDATE DonHang SET TrangThai = ? WHERE MaDonHang = ?';
  db.query(sql, [TrangThai, MaDonHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
DonHang.delete = (MaDonHang, callback) => {
  const sql = 'DELETE FROM DonHang WHERE MaDonHang = ?';
  db.query(sql, [MaDonHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
