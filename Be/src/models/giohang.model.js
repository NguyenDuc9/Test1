const db = require('../common/common');

const GioHang = function (data) {
  this.MaGioHang = data.MaGioHang;
  this.MaNguoiDung = data.MaNguoiDung;
  this.NgayTao = data.NgayTao;
};

module.exports = GioHang;

// 🔹 Lấy tất cả
GioHang.getAll = (callback) => {
  const sql = 'SELECT * FROM GioHang';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
GioHang.getById = (MaGioHang, callback) => {
  const sql = 'SELECT * FROM GioHang WHERE MaGioHang = ?';
  db.query(sql, [MaGioHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaNguoiDung
GioHang.getByMaNguoiDung = (MaNguoiDung, callback) => {
  const sql = 'SELECT * FROM GioHang WHERE MaNguoiDung = ?';
  db.query(sql, [MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
GioHang.create = (data, callback) => {
  const sql = 'INSERT INTO GioHang SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
GioHang.update = (data, MaGioHang, callback) => {
  const sql = 'UPDATE GioHang SET ? WHERE MaGioHang = ?';
  db.query(sql, [data, MaGioHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
GioHang.delete = (MaGioHang, callback) => {
  const sql = 'DELETE FROM GioHang WHERE MaGioHang = ?';
  db.query(sql, [MaGioHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
