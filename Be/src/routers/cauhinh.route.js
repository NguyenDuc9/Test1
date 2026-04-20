const express = require('express');
const router = express.Router();
const controller = require('../controllers/cauhinh.controller');

router.get('/', controller.getAll);
router.get('/:MaCauHinh', controller.getById);
router.get('/sanpham/:MaSanPham', controller.getByMaSanPham);
router.post('/', controller.create);
router.put('/:MaCauHinh', controller.update);
router.delete('/:MaCauHinh', controller.delete);

module.exports = router;
