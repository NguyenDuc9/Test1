const db = require('../common/common');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.register = async (req, res) => {
  const { TenDangNhap, MatKhau, HoTen, Email, SoDienThoai, VaiTro } = req.body;

  if (!TenDangNhap || !MatKhau) {
    return res.status(400).json({ message: 'Thiếu thông tin đăng ký' });
  }

  try {
    const [users] = await db
      .promise()
      .query('SELECT * FROM NguoiDung WHERE TenDangNhap = ?', [TenDangNhap]);

    if (users && users.length > 0) {
      return res.status(400).json({ message: 'Tên đăng nhập đã tồn tại' });
    }

    await db
      .promise()
      .query(
        'INSERT INTO NguoiDung (TenDangNhap, MatKhau, HoTen, Email, SoDienThoai, VaiTro, TrangThai) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [
          TenDangNhap,
          MatKhau,
          HoTen || null,
          Email || null,
          SoDienThoai || null,
          VaiTro || 'KhachHang',
          true,
        ],
      );

    return res.status(201).json({ message: 'Đăng ký thành công' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Lỗi server' });
  }
};
exports.login = (req, res) => {
  const { TenDangNhap, MatKhau } = req.body;

  if (!TenDangNhap || !MatKhau) {
    return res.status(400).json({ message: 'Thiếu thông tin đăng nhập' });
  }

  db.query(
    'select * from NguoiDung where TenDangNhap = ?',
    [TenDangNhap],
    (err, users) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (users.length === 0) {
        return res
          .status(404)
          .json({ message: 'Tài khoản hoặc mật khẩu không đúng' });
      }

      const user = users[0];

      // ❌ SO SÁNH TRỰC TIẾP
      if (MatKhau !== user.MatKhau) {
        return res
          .status(401)
          .json({ message: 'Tài khoản hoặc mật khẩu không đúng' });
      }

      const accessToken = jwt.sign(
        {
          id: user.HoTen,
          role: user.VaiTro,
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' },
      );

      return res.status(200).json({
        accessToken,
        user: {
          TenDangNhap: user.TenDangNhap,
          MaNguoiDung: user.MaNguoiDung,
          HoTen: user.HoTen,
          Email: user.Email,
          SoDienThoai: user.SoDienThoai,
          VaiTro: user.VaiTro,
        },
      });
    },
  );
};
