const db = require('../common/common');

const SanPham = function (data) {
  this.MaSanPham = data.MaSanPham;
  this.TenSanPham = data.TenSanPham;
  this.MaDanhMuc = data.MaDanhMuc;
  this.MaThuongHieu = data.MaThuongHieu;
  this.GiaNhap = data.GiaNhap;
  this.GiaBan = data.GiaBan;
  this.SoLuongTon = data.SoLuongTon;
  this.HinhAnh = data.HinhAnh;
  this.MoTa = data.MoTa;
  this.TrangThai = data.TrangThai;
  this.NgayTao = data.NgayTao;
};

module.exports = SanPham;

// 🔹 Lấy tất cả
SanPham.getAll = (callback) => {
  const sql = 'SELECT * FROM SanPham';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
SanPham.getById = (MaSanPham, callback) => {
  const sql = 'SELECT * FROM SanPham WHERE MaSanPham = ?';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
SanPham.create = (sanpham, callback) => {
  const sql = 'INSERT INTO SanPham SET ?';
  db.query(sql, [sanpham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
SanPham.update = (sanpham, MaSanPham, callback) => {
  const sql = 'UPDATE SanPham SET ? WHERE MaSanPham = ?';
  db.query(sql, [sanpham, MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
SanPham.delete = (MaSanPham, callback) => {
  const sql = 'DELETE FROM SanPham WHERE MaSanPham = ?';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
