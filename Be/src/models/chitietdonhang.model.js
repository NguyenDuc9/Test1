const db = require('../common/common');

const ChiTietDonHang = function (data) {
  this.MaChiTiet = data.MaChiTiet;
  this.MaDonHang = data.MaDonHang;
  this.MaSanPham = data.MaSanPham;
  this.SoLuong = data.SoLuong;
  this.DonGia = data.DonGia;
};

module.exports = ChiTietDonHang;

// 🔹 Lấy tất cả
ChiTietDonHang.getAll = (callback) => {
  const sql = 'SELECT * FROM ChiTietDonHang';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
ChiTietDonHang.getById = (MaChiTiet, callback) => {
  const sql = 'SELECT * FROM ChiTietDonHang WHERE MaChiTiet = ?';
  db.query(sql, [MaChiTiet], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaDonHang
ChiTietDonHang.getByMaDonHang = (MaDonHang, callback) => {
  const sql = 'SELECT * FROM ChiTietDonHang WHERE MaDonHang = ?';
  db.query(sql, [MaDonHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
ChiTietDonHang.create = (data, callback) => {
  const sql = 'INSERT INTO ChiTietDonHang SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm nhiều
ChiTietDonHang.createMultiple = (items, callback) => {
  if (!items || items.length === 0) {
    return callback(null, { affectedRows: 0 });
  }

  const sql =
    'INSERT INTO ChiTietDonHang (MaDonHang, MaSanPham, SoLuong, DonGia) VALUES ?';
  const values = items.map((item) => [
    item.MaDonHang,
    item.MaSanPham,
    item.SoLuong,
    item.DonGia,
  ]);

  db.query(sql, [values], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
ChiTietDonHang.update = (data, MaChiTiet, callback) => {
  const sql = 'UPDATE ChiTietDonHang SET ? WHERE MaChiTiet = ?';
  db.query(sql, [data, MaChiTiet], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
ChiTietDonHang.delete = (MaChiTiet, callback) => {
  const sql = 'DELETE FROM ChiTietDonHang WHERE MaChiTiet = ?';
  db.query(sql, [MaChiTiet], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa theo MaDonHang
ChiTietDonHang.deleteByMaDonHang = (MaDonHang, callback) => {
  const sql = 'DELETE FROM ChiTietDonHang WHERE MaDonHang = ?';
  db.query(sql, [MaDonHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
