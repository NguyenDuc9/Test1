const express = require('express');
const router = express.Router();
const controller = require('../controllers/nhacungcap.controller');

router.get('/', controller.getAll);
router.get('/:MaNhaCungCap', controller.getById);
router.post('/', controller.create);
router.put('/:MaNhaCungCap', controller.update);
router.delete('/:MaNhaCungCap', controller.delete);

module.exports = router;
