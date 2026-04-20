const db = require('../common/common');

const SanPham_KhuyenMai = function (data) {
  this.Ma = data.Ma;
  this.MaSanPham = data.MaSanPham;
  this.MaKhuyenMai = data.MaKhuyenMai;
};

module.exports = SanPham_KhuyenMai;

// 🔹 Lấy tất cả
SanPham_KhuyenMai.getAll = (callback) => {
  const sql = 'SELECT * FROM SanPham_KhuyenMai';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
SanPham_KhuyenMai.getById = (Ma, callback) => {
  const sql = 'SELECT * FROM SanPham_KhuyenMai WHERE Ma = ?';
  db.query(sql, [Ma], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaSanPham
SanPham_KhuyenMai.getByMaSanPham = (MaSanPham, callback) => {
  const sql = 'SELECT * FROM SanPham_KhuyenMai WHERE MaSanPham = ?';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaKhuyenMai
SanPham_KhuyenMai.getByMaKhuyenMai = (MaKhuyenMai, callback) => {
  const sql = 'SELECT * FROM SanPham_KhuyenMai WHERE MaKhuyenMai = ?';
  db.query(sql, [MaKhuyenMai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy khuyến mãi của sản phẩm (đang hoạt động)
SanPham_KhuyenMai.getActiveByMaSanPham = (MaSanPham, callback) => {
  const sql = `
    SELECT km.* FROM SanPham_KhuyenMai spkm
    JOIN KhuyenMai km ON spkm.MaKhuyenMai = km.MaKhuyenMai
    WHERE spkm.MaSanPham = ? AND km.TrangThai = TRUE 
    AND km.NgayBatDau <= NOW() AND km.NgayKetThuc >= NOW()
  `;
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
SanPham_KhuyenMai.create = (data, callback) => {
  const sql = 'INSERT INTO SanPham_KhuyenMai SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
SanPham_KhuyenMai.delete = (Ma, callback) => {
  const sql = 'DELETE FROM SanPham_KhuyenMai WHERE Ma = ?';
  db.query(sql, [Ma], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa theo MaSanPham
SanPham_KhuyenMai.deleteByMaSanPham = (MaSanPham, callback) => {
  const sql = 'DELETE FROM SanPham_KhuyenMai WHERE MaSanPham = ?';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa theo MaKhuyenMai
SanPham_KhuyenMai.deleteByMaKhuyenMai = (MaKhuyenMai, callback) => {
  const sql = 'DELETE FROM SanPham_KhuyenMai WHERE MaKhuyenMai = ?';
  db.query(sql, [MaKhuyenMai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
