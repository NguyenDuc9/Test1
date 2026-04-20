const express = require('express');
const router = express.Router();
const controller = require('../controllers/giohang.controller');

router.get('/', controller.getAll);
router.get('/:MaGioHang', controller.getById);
router.get('/nguoidung/:MaNguoiDung', controller.getByMaNguoiDung);
router.post('/', controller.create);
router.put('/:MaGioHang', controller.update);
router.delete('/:MaGioHang', controller.delete);

module.exports = router;
