const db = require('../common/common');

const NguoiDung = function (data) {
  this.MaNguoiDung = data.MaNguoiDung;
  this.TenDangNhap = data.TenDangNhap;
  this.MatKhau = data.MatKhau;
  this.HoTen = data.HoTen;
  this.Email = data.Email;
  this.SoDienThoai = data.SoDienThoai;
  this.VaiTro = data.VaiTro;
  this.TrangThai = data.TrangThai;
  this.NgayTao = data.NgayTao;
};

module.exports = NguoiDung;

// 🔹 Lấy tất cả
NguoiDung.getAll = (callback) => {
  const sql = 'SELECT * FROM NguoiDung';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
NguoiDung.getById = (MaNguoiDung, callback) => {
  const sql = 'SELECT * FROM NguoiDung WHERE MaNguoiDung = ?';
  db.query(sql, [MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo TenDangNhap
NguoiDung.getByTenDangNhap = (TenDangNhap, callback) => {
  const sql = 'SELECT * FROM NguoiDung WHERE TenDangNhap = ?';
  db.query(sql, [TenDangNhap], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
NguoiDung.create = (data, callback) => {
  const sql = 'INSERT INTO NguoiDung SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
NguoiDung.update = (data, MaNguoiDung, callback) => {
  const sql = 'UPDATE NguoiDung SET ? WHERE MaNguoiDung = ?';
  db.query(sql, [data, MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
NguoiDung.delete = (MaNguoiDung, callback) => {
  const sql = 'DELETE FROM NguoiDung WHERE MaNguoiDung = ?';
  db.query(sql, [MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Đổi mật khẩu
NguoiDung.changePassword = (MaNguoiDung, MatKhauMoi, callback) => {
  const sql = 'UPDATE NguoiDung SET MatKhau = ? WHERE MaNguoiDung = ?';
  db.query(sql, [MatKhauMoi, MaNguoiDung], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
