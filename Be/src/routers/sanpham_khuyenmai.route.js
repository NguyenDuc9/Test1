const express = require('express');
const router = express.Router();
const controller = require('../controllers/sanpham_khuyenmai.controller');

router.get('/', controller.getAll);
router.get('/:Ma', controller.getById);
router.get('/sanpham/:MaSanPham', controller.getByMaSanPham);
router.get('/sanpham/:MaSanPham/active', controller.getActiveByMaSanPham);
router.get('/khuyenmai/:MaKhuyenMai', controller.getByMaKhuyenMai);
router.post('/', controller.create);
router.delete('/:Ma', controller.delete);
router.delete('/sanpham/:MaSanPham', controller.deleteByMaSanPham);

module.exports = router;
