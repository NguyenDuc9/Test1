const express = require('express');
const router = express.Router();
const controller = require('../controllers/auth.controler');

// Công khai - không cần token
router.post('/login', controller.login);

// Các route cần auth/permission ở admin.router hoặc user.router
router.post('/register', controller.register);
module.exports = router;
