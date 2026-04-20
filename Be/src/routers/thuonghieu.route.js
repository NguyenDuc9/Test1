const express = require('express');
const router = express.Router();
const controller = require('../controllers/thuonghieu.controller');

router.get('/', controller.getAll);
router.get('/:MaThuongHieu', controller.getById);
router.post('/', controller.create);
router.put('/:MaThuongHieu', controller.update);
router.delete('/:MaThuongHieu', controller.delete);

module.exports = router;
