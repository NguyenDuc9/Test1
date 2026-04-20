const express = require('express');
const router = express.Router();
const controller = require('../controllers/chitietdonhang.controller');

router.get('/', controller.getAll);
router.get('/:MaChiTiet', controller.getById);
router.get('/donhang/:MaDonHang', controller.getByMaDonHang);
router.post('/', controller.create);
router.post('/multiple', controller.createMultiple);
router.put('/:MaChiTiet', controller.update);
router.delete('/:MaChiTiet', controller.delete);

module.exports = router;
