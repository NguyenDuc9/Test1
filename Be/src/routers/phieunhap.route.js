const express = require('express');
const router = express.Router();
const controller = require('../controllers/phieunhap.controller');

router.get('/', controller.getAll);
router.get('/:MaPhieuNhap', controller.getById);
router.post('/', controller.create);
router.put('/:MaPhieuNhap', controller.update);
router.put('/tongtien/:MaPhieuNhap', controller.updateTongTien);
router.delete('/:MaPhieuNhap', controller.delete);

module.exports = router;
