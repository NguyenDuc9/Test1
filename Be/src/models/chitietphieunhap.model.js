const db = require('../common/common');

const ChiTietPhieuNhap = function (data) {
  this.MaCTPN = data.MaCTPN;
  this.MaPhieuNhap = data.MaPhieuNhap;
  this.MaSanPham = data.MaSanPham;
  this.SoLuong = data.SoLuong;
  this.GiaNhap = data.GiaNhap;
};

module.exports = ChiTietPhieuNhap;

// 🔹 Lấy tất cả
ChiTietPhieuNhap.getAll = (callback) => {
  db.query('SELECT * FROM ChiTietPhieuNhap', (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
ChiTietPhieuNhap.getById = (id, callback) => {
  db.query(
    'SELECT * FROM ChiTietPhieuNhap WHERE MaCTPN = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Lấy theo Phiếu Nhập
ChiTietPhieuNhap.getByPhieuNhap = (MaPhieuNhap, callback) => {
  db.query(
    'SELECT * FROM ChiTietPhieuNhap WHERE MaPhieuNhap = ?',
    [MaPhieuNhap],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Thêm
ChiTietPhieuNhap.create = (data, callback) => {
  db.query('INSERT INTO ChiTietPhieuNhap SET ?', [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
ChiTietPhieuNhap.update = (data, id, callback) => {
  db.query(
    'UPDATE ChiTietPhieuNhap SET ? WHERE MaCTPN = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Xóa
ChiTietPhieuNhap.delete = (id, callback) => {
  db.query(
    'DELETE FROM ChiTietPhieuNhap WHERE MaCTPN = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};
