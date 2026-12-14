const router = require('express').Router();
const { body } = require('express-validator');
const c = require('../controllers/authController');
const { validate } = require('../middleware/errors');

const email = body('email').isEmail().withMessage('Enter a valid email');
const password = body('password').isString().isLength({ min: 6, max: 72 })
  .withMessage('Password must be 6 to 72 characters');
const name = body('name').isString().trim().notEmpty().withMessage('Name is required');

router.post('/register', name, email, password, validate, c.register);
router.post('/login', email, password, validate, c.login);

module.exports = router;
