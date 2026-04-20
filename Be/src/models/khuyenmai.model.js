const db = require('../common/common');

const KhuyenMai = function (data) {
  this.MaKhuyenMai = data.MaKhuyenMai;
  this.TenKhuyenMai = data.TenKhuyenMai;
  this.PhanTramGiam = data.PhanTramGiam;
  this.NgayBatDau = data.NgayBatDau;
  this.NgayKetThuc = data.NgayKetThuc;
  this.TrangThai = data.TrangThai;
};

module.exports = KhuyenMai;

// 🔹 Lấy tất cả
KhuyenMai.getAll = (callback) => {
  const sql = 'SELECT * FROM KhuyenMai';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
KhuyenMai.getById = (MaKhuyenMai, callback) => {
  const sql = 'SELECT * FROM KhuyenMai WHERE MaKhuyenMai = ?';
  db.query(sql, [MaKhuyenMai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy khuyến mãi đang hoạt động
KhuyenMai.getActive = (callback) => {
  const sql =
    'SELECT * FROM KhuyenMai WHERE TrangThai = TRUE AND NgayBatDau <= NOW() AND NgayKetThuc >= NOW()';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
KhuyenMai.create = (data, callback) => {
  const sql = 'INSERT INTO KhuyenMai SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
KhuyenMai.update = (data, MaKhuyenMai, callback) => {
  const sql = 'UPDATE KhuyenMai SET ? WHERE MaKhuyenMai = ?';
  db.query(sql, [data, MaKhuyenMai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
KhuyenMai.delete = (MaKhuyenMai, callback) => {
  const sql = 'DELETE FROM KhuyenMai WHERE MaKhuyenMai = ?';
  db.query(sql, [MaKhuyenMai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật trạng thái
KhuyenMai.updateTrangThai = (MaKhuyenMai, TrangThai, callback) => {
  const sql = 'UPDATE KhuyenMai SET TrangThai = ? WHERE MaKhuyenMai = ?';
  db.query(sql, [TrangThai, MaKhuyenMai], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
