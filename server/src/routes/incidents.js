const router = require('express').Router();
const { body, param, query } = require('express-validator');
const c = require('../controllers/incidentController');
const auth = require('../middleware/auth');
const { validate } = require('../middleware/errors');
const { SEVERITIES, STATUSES } = require('../models/Incident');

const id = param('id').isMongoId().withMessage('Invalid incident id');
const title = () => body('title').isString().trim().isLength({ min: 1, max: 120 })
  .withMessage('Title must be 1 to 120 characters');
const fields = [
  body('description').optional().isString().trim().isLength({ max: 2000 }).withMessage('Description is too long'),
  body('severity').optional().isIn(SEVERITIES).withMessage('Invalid severity'),
  body('status').optional().isIn(STATUSES).withMessage('Invalid status'),
];
const filters = [
  query('status').optional().isIn(STATUSES).withMessage('Invalid status filter'),
  query('severity').optional().isIn(SEVERITIES).withMessage('Invalid severity filter'),
];
const note = body('text').isString().trim().isLength({ min: 1, max: 500 })
  .withMessage('Note must be 1 to 500 characters');

router.use(auth);
router.get('/', filters, validate, c.list);
router.get('/stats', c.stats);
router.post('/', title(), fields, validate, c.create);
router.get('/:id', id, validate, c.get);
router.patch('/:id', id, title().optional(), fields, validate, c.update);
router.delete('/:id', id, validate, c.remove);
router.post('/:id/notes', id, note, validate, c.addNote);

module.exports = router;
