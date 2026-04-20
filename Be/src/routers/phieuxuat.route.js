const express = require('express');
const router = express.Router();
const controller = require('../controllers/phieuxuat.controller');

router.get('/', controller.getAll);
router.get('/:MaPhieuXuat', controller.getById);
router.post('/', controller.create);
router.put('/:MaPhieuXuat', controller.update);
router.delete('/:MaPhieuXuat', controller.delete);

module.exports = router;
