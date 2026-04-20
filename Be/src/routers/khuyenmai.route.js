const express = require('express');
const router = express.Router();
const controller = require('../controllers/khuyenmai.controller');

router.get('/', controller.getAll);
router.get('/active', controller.getActive);
router.get('/:MaKhuyenMai', controller.getById);
router.post('/', controller.create);
router.put('/:MaKhuyenMai', controller.update);
router.put('/:MaKhuyenMai/trangthai', controller.updateTrangThai);
router.delete('/:MaKhuyenMai', controller.delete);

module.exports = router;
