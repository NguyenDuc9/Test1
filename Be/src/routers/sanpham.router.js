const express = require('express');
const router = express.Router();
const controller = require('../controllers/sanpham.controller');

// GET all
router.get('/', controller.getAll);

// GET by id
router.get('/:MaSanPham', controller.getById);

// POST
router.post('/', controller.create);

// PUT
router.put('/:MaSanPham', controller.update);

// DELETE
router.delete('/:MaSanPham', controller.delete);

module.exports = router;
