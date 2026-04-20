const db = require('../common/common');

const DanhGia = function (data) {
  this.MaDanhGia = data.MaDanhGia;
  this.MaNguoiDung = data.MaNguoiDung;
  this.MaSanPham = data.MaSanPham;
  this.SoSao = data.SoSao;
  this.NoiDung = data.NoiDung;
  this.NgayDanhGia = data.NgayDanhGia;
};

module.exports = DanhGia;

// 🔹 Lấy tất cả
DanhGia.getAll = (callback) => {
  const sql = 'SELECT * FROM DanhGia ORDER BY NgayDanhGia DESC';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
DanhGia.getById = (MaDanhGia, callback) => {
  const sql = 'SELECT * FROM DanhGia WHERE MaDanhGia = ?';
  db.query(sql, [MaDanhGia], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaSanPham
DanhGia.getByMaSanPham = (MaSanPham, callback) => {
  const sql =
    'SELECT * FROM DanhGia WHERE MaSanPham = ? ORDER BY NgayDanhGia DESC';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaNguoiDung
DanhGia.getByMaNguoiDung = (MaNguoiDung, callback) => {
  const sql =
    'SELECT * FROM DanhGia WHERE MaNguoiDung = ? ORDER BY NgayDanhGia DESC';
  db.query(sql, [MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy trung bình số sao của sản phẩm
DanhGia.getAverageRating = (MaSanPham, callback) => {
  const sql =
    'SELECT AVG(SoSao) as avgRating, COUNT(*) as totalReviews FROM DanhGia WHERE MaSanPham = ?';
  db.query(sql, [MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
DanhGia.create = (data, callback) => {
  const sql = 'INSERT INTO DanhGia SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
DanhGia.update = (data, MaDanhGia, callback) => {
  const sql = 'UPDATE DanhGia SET ? WHERE MaDanhGia = ?';
  db.query(sql, [data, MaDanhGia], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
DanhGia.delete = (MaDanhGia, callback) => {
  const sql = 'DELETE FROM DanhGia WHERE MaDanhGia = ?';
  db.query(sql, [MaDanhGia], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
