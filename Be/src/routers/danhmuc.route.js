const express = require('express');
const router = express.Router();
const controller = require('../controllers/danhmuc.controller');

router.get('/', controller.getAll);
router.get('/:MaDanhMuc', controller.getById);
router.post('/', controller.create);
router.put('/:MaDanhMuc', controller.update);
router.delete('/:MaDanhMuc', controller.delete);

module.exports = router;
