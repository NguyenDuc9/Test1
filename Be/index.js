const express = require('express');
const db = require('./src/common/common.js');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route test
app.get('/', (req, res) => {
  res.send('Server Node.js đang chạy 🚀');
});

const sanPhamRoute = require('./src/routers/sanpham.router.js');
app.use('/api/sanpham', sanPhamRoute);

// Auth route
const authRoute = require('./src/routers/auth.route.js');
app.use('/api/auth', authRoute);
// API mẫu
app.get('/api/test', (req, res) => {
  res.send('hello api');
});
//phieu nhap
const phieuNhapRoute = require('./src/routers/phieunhap.route');
app.use('/api/phieunhap', phieuNhapRoute);
//phieu xuat
const phieuXuatRoute = require('./src/routers/phieuxuat.route');
app.use('/api/phieuxuat', phieuXuatRoute);
//chi tiet phieu nhap
const ctPhieuNhapRoute = require('./src/routers/ctphieunhap.route');
app.use('/api/chitietphieunhap', ctPhieuNhapRoute);
//chi tiet phieu xuat
const ctPhieuXuatRoute = require('./src/routers/ctphieuxuat.route');
app.use('/api/chitietphieuxuat', ctPhieuXuatRoute);
//danh muc
const danhMucRoute = require('./src/routers/danhmuc.route');
app.use('/api/danhmuc', danhMucRoute);
// nha cung cap
const nhaCungCapRoute = require('./src/routers/nhacungcap.route');
app.use('/api/nhacungcap', nhaCungCapRoute);

// Người dùng
const nguoiDungRoute = require('./src/routers/nguoidung.route');
app.use('/api/nguoidung', nguoiDungRoute);

// Thương hiệu
const thuongHieuRoute = require('./src/routers/thuonghieu.route');
app.use('/api/thuonghieu', thuongHieuRoute);

// Cấu hình
const cauHinhRoute = require('./src/routers/cauhinh.route');
app.use('/api/cauhinh', cauHinhRoute);

// Giỏ hàng
const gioHangRoute = require('./src/routers/giohang.route');
app.use('/api/giohang', gioHangRoute);

// Chi tiết giỏ hàng
const chiTietGioHangRoute = require('./src/routers/chitietgiohang.route');
app.use('/api/chitietgiohang', chiTietGioHangRoute);

// Đơn hàng
const donHangRoute = require('./src/routers/donhang.route');
app.use('/api/donhang', donHangRoute);

// Chi tiết đơn hàng
const chiTietDonHangRoute = require('./src/routers/chitietdonhang.route');
app.use('/api/chitietdonhang', chiTietDonHangRoute);

// Khuyến mãi
const khuyenMaiRoute = require('./src/routers/khuyenmai.route');
app.use('/api/khuyenmai', khuyenMaiRoute);

// Sản phẩm khuyến mãi
const sanPhamKhuyenMaiRoute = require('./src/routers/sanpham_khuyenmai.route');
app.use('/api/sanpham_khuyenmai', sanPhamKhuyenMaiRoute);

// Đánh giá
const danhGiaRoute = require('./src/routers/danhgia.route');
app.use('/api/danhgia', danhGiaRoute);

// Start server
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
