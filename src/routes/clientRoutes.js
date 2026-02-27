const express = require('express');
const { body } = require('express-validator');
const {
  getClients,
  createClient,
  getClient,
  updateClient,
  deleteClient,
} = require('../controllers/clientController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getClients)
  .post(
    validate([body('name').trim().notEmpty().withMessage('Client name is required')]),
    createClient
  );

router.route('/:id').get(getClient).put(updateClient).delete(deleteClient);

module.exports = router;
