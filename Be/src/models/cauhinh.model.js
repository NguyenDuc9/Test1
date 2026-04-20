const db = require('../common/common');

const CauHinh = function (data) {
  this.MaCauHinh = data.MaCauHinh;
  this.MaSanPham = data.MaSanPham;
  this.CPU = data.CPU;
  this.RAM = data.RAM;
  this.OCung = data.OCung;
  this.CardManHinh = data.CardManHinh;
  this.ManHinh = data.ManHinh;
  this.HeDieuHanh = data.HeDieuHanh;
};

module.exports = CauHinh;

// 🔹 Lấy tất cả
CauHinh.getAll = (callback) => {
  const sql = 'SELECT * FROM CauHinh';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
CauHinh.getById = (MaCauHinh, callback) => {
  const sql = 'SELECT * FROM CauHinh WHERE MaCauHinh = ?';
  db.query(sql, [MaCauHinh], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaSanPham
CauHinh.getByMaSanPham = (MaSanPham, callback) => {
  const sql = 'SELECT * FROM CauHinh WHERE MaSanPham = ?';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
CauHinh.create = (data, callback) => {
  const sql = 'INSERT INTO CauHinh SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
CauHinh.update = (data, MaCauHinh, callback) => {
  const sql = 'UPDATE CauHinh SET ? WHERE MaCauHinh = ?';
  db.query(sql, [data, MaCauHinh], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
CauHinh.delete = (MaCauHinh, callback) => {
  const sql = 'DELETE FROM CauHinh WHERE MaCauHinh = ?';
  db.query(sql, [MaCauHinh], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
