const db = require('../common/common');

const NhaCungCap = function (data) {
  this.MaNhaCungCap = data.MaNhaCungCap;
  this.TenNhaCungCap = data.TenNhaCungCap;
  this.DienThoai = data.DienThoai;
  this.Email = data.Email;
  this.DiaChi = data.DiaChi;
};

module.exports = NhaCungCap;

// 🔹 Lấy tất cả
NhaCungCap.getAll = (callback) => {
  db.query('SELECT * FROM NhaCungCap', (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
NhaCungCap.getById = (id, callback) => {
  db.query(
    'SELECT * FROM NhaCungCap WHERE MaNhaCungCap = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Thêm
NhaCungCap.create = (data, callback) => {
  db.query('INSERT INTO NhaCungCap SET ?', [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
NhaCungCap.update = (data, id, callback) => {
  db.query(
    'UPDATE NhaCungCap SET ? WHERE MaNhaCungCap = ?',
    [data, id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};

// 🔹 Xóa
NhaCungCap.delete = (id, callback) => {
  db.query(
    'DELETE FROM NhaCungCap WHERE MaNhaCungCap = ?',
    [id],
    (err, result) => {
      if (err) return callback(err, null);
      callback(null, result);
    },
  );
};
