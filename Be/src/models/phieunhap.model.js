const db = require('../common/common');

const PhieuNhap = function (data) {
  this.MaPhieuNhap = data.MaPhieuNhap;
  this.MaNhaCungCap = data.MaNhaCungCap;
  this.MaNguoiDung = data.MaNguoiDung;
  this.NgayNhap = data.NgayNhap;
  this.TongTien = data.TongTien;
};

module.exports = PhieuNhap;

// 🔹 Lấy tất cả
PhieuNhap.getAll = (callback) => {
  db.query('SELECT * FROM PhieuNhap', (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
PhieuNhap.getById = (id, callback) => {
  db.query(
    'SELECT * FROM PhieuNhap WHERE MaPhieuNhap = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Thêm mới
PhieuNhap.create = (data, callback) => {
  db.query('INSERT INTO PhieuNhap SET ?', [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật (THIẾU trong code bạn)
PhieuNhap.update = (data, id, callback) => {
  db.query(
    'UPDATE PhieuNhap SET ? WHERE MaPhieuNhap = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};
PhieuNhap.updateTongTien = (data, id, callback) => {
  db.query(
    'UPDATE PhieuNhap SET ? WHERE MaPhieuNhap = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Xóa
PhieuNhap.delete = (id, callback) => {
  db.query(
    'DELETE FROM PhieuNhap WHERE MaPhieuNhap = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};
