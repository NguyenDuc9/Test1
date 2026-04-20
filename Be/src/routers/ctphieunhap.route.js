const express = require('express');
const router = express.Router();
const controller = require('../controllers/ctphieunhap.controller');

// 🔹 CRUD
router.get('/', controller.getAll);
router.get('/:MaCTPN', controller.getById);
router.get('/phieunhap/:MaPhieuNhap', controller.getByPhieuNhap);

router.post('/', controller.create);
router.put('/:MaCTPN', controller.update);
router.delete('/:MaCTPN', controller.delete);

module.exports = router;
