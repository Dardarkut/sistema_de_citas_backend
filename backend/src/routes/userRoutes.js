const express = require('express');
const { getUsers } = require('../controllers/userController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { authorizeRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', authenticateToken, authorizeRole('admin'), getUsers);

module.exports = router;
