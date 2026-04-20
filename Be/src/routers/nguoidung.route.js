const express = require('express');
const router = express.Router();
const controller = require('../controllers/nguoidung.controller');

router.get('/', controller.getAll);
router.get('/:MaNguoiDung', controller.getById);
router.post('/', controller.create);
router.put('/:MaNguoiDung', controller.update);
router.delete('/:MaNguoiDung', controller.delete);
router.put('/:MaNguoiDung/change-password', controller.changePassword);

module.exports = router;
