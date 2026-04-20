const db = require('../common/common');

const PhieuXuat = function (data) {
  this.MaPhieuXuat = data.MaPhieuXuat;
  this.MaNguoiDung = data.MaNguoiDung;
  this.NgayXuat = data.NgayXuat;
  this.LyDo = data.LyDo;
};

module.exports = PhieuXuat;

// 🔹 Lấy tất cả
PhieuXuat.getAll = (callback) => {
  db.query('SELECT * FROM PhieuXuat', (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
PhieuXuat.getById = (id, callback) => {
  db.query(
    'SELECT * FROM PhieuXuat WHERE MaPhieuXuat = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Thêm
PhieuXuat.create = (data, callback) => {
  db.query('INSERT INTO PhieuXuat SET ?', [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
PhieuXuat.update = (data, id, callback) => {
  db.query(
    'UPDATE PhieuXuat SET ? WHERE MaPhieuXuat = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Xóa
PhieuXuat.delete = (id, callback) => {
  db.query(
    'DELETE FROM PhieuXuat WHERE MaPhieuXuat = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};
