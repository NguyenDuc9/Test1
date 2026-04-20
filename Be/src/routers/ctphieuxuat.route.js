const express = require('express');
const router = express.Router();
const controller = require('../controllers/ctphieuxuat.controller');

// 🔹 CRUD
router.get('/', controller.getAll);
router.get('/:MaCTPX', controller.getById);
router.get('/phieuxuat/:MaPhieuXuat', controller.getByPhieuXuat);

router.post('/', controller.create);
router.put('/:MaCTPX', controller.update);
router.delete('/:MaCTPX', controller.delete);

module.exports = router;
