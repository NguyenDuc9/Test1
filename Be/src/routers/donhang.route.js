const express = require('express');
const router = express.Router();
const controller = require('../controllers/donhang.controller');

router.get('/', controller.getAll);
router.get('/:MaDonHang', controller.getById);
router.get('/nguoidung/:MaNguoiDung', controller.getByMaNguoiDung);
router.get('/trangthai/:TrangThai', controller.getByTrangThai);
router.get('/:MaDonHang/chitiet', controller.getChiTiet);
router.post('/', controller.create);
router.put('/:MaDonHang', controller.update);
router.put('/:MaDonHang/trangthai', controller.updateTrangThai);
router.delete('/:MaDonHang', controller.delete);

module.exports = router;
