const express = require('express');
const router = express.Router();
const controller = require('../controllers/danhgia.controller');

router.get('/', controller.getAll);
router.get('/:MaDanhGia', controller.getById);
router.get('/sanpham/:MaSanPham', controller.getByMaSanPham);
router.get('/sanpham/:MaSanPham/rating', controller.getAverageRating);
router.get('/nguoidung/:MaNguoiDung', controller.getByMaNguoiDung);
router.post('/', controller.create);
router.put('/:MaDanhGia', controller.update);
router.delete('/:MaDanhGia', controller.delete);

module.exports = router;
