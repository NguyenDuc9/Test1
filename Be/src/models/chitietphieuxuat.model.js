const db = require('../common/common');

const ChiTietPhieuXuat = function (data) {
  this.MaCTPX = data.MaCTPX;
  this.MaPhieuXuat = data.MaPhieuXuat;
  this.MaSanPham = data.MaSanPham;
  this.SoLuong = data.SoLuong;
};

module.exports = ChiTietPhieuXuat;

// 🔹 Lấy tất cả
ChiTietPhieuXuat.getAll = (callback) => {
  db.query('SELECT * FROM ChiTietPhieuXuat', (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
ChiTietPhieuXuat.getById = (id, callback) => {
  db.query(
    'SELECT * FROM ChiTietPhieuXuat WHERE MaCTPX = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Lấy theo Phiếu Xuất
ChiTietPhieuXuat.getByPhieuXuat = (MaPhieuXuat, callback) => {
  db.query(
    'SELECT * FROM ChiTietPhieuXuat WHERE MaPhieuXuat = ?',
    [MaPhieuXuat],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Thêm
ChiTietPhieuXuat.create = (data, callback) => {
  db.query('INSERT INTO ChiTietPhieuXuat SET ?', [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
ChiTietPhieuXuat.update = (data, id, callback) => {
  db.query(
    'UPDATE ChiTietPhieuXuat SET ? WHERE MaCTPX = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Xóa
ChiTietPhieuXuat.delete = (id, callback) => {
  db.query(
    'DELETE FROM ChiTietPhieuXuat WHERE MaCTPX = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};
