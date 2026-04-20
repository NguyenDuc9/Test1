const db = require('../common/common');

const ThuongHieu = function (data) {
  this.MaThuongHieu = data.MaThuongHieu;
  this.TenThuongHieu = data.TenThuongHieu;
  this.QuocGia = data.QuocGia;
};

module.exports = ThuongHieu;

// 🔹 Lấy tất cả
ThuongHieu.getAll = (callback) => {
  const sql = 'SELECT * FROM ThuongHieu';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
ThuongHieu.getById = (MaThuongHieu, callback) => {
  const sql = 'SELECT * FROM ThuongHieu WHERE MaThuongHieu = ?';
  db.query(sql, [MaThuongHieu], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
ThuongHieu.create = (data, callback) => {
  const sql = 'INSERT INTO ThuongHieu SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
ThuongHieu.update = (data, MaThuongHieu, callback) => {
  const sql = 'UPDATE ThuongHieu SET ? WHERE MaThuongHieu = ?';
  db.query(sql, [data, MaThuongHieu], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
ThuongHieu.delete = (MaThuongHieu, callback) => {
  const sql = 'DELETE FROM ThuongHieu WHERE MaThuongHieu = ?';
  db.query(sql, [MaThuongHieu], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
