const db = require('../common/common');

const DanhMuc = function (data) {
  this.MaDanhMuc = data.MaDanhMuc;
  this.TenDanhMuc = data.TenDanhMuc;
  this.MoTa = data.MoTa;
};

module.exports = DanhMuc;

// 🔹 Lấy tất cả
DanhMuc.getAll = (callback) => {
  db.query('SELECT * FROM DanhMuc', (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
DanhMuc.getById = (id, callback) => {
  db.query('SELECT * FROM DanhMuc WHERE MaDanhMuc = ?', [id], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
DanhMuc.create = (data, callback) => {
  db.query('INSERT INTO DanhMuc SET ?', [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
DanhMuc.update = (data, id, callback) => {
  db.query(
    'UPDATE DanhMuc SET ? WHERE MaDanhMuc = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Xóa
DanhMuc.delete = (id, callback) => {
  db.query('DELETE FROM DanhMuc WHERE MaDanhMuc = ?', [id], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
