const express = require('express');
const { body } = require('express-validator');
const {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
} = require('../controllers/lead.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

const leadValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[+]?[\d\s\-().]{7,20}$/)
    .withMessage('Please provide a valid phone number'),
  body('status')
    .optional()
    .isIn(['New', 'Contacted', 'Closed'])
    .withMessage('Status must be New, Contacted, or Closed'),
];

const updateValidation = [
  body('name').optional().trim().notEmpty().isLength({ max: 100 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('phone')
    .optional()
    .matches(/^[+]?[\d\s\-().]{7,20}$/)
    .withMessage('Please provide a valid phone number'),
  body('status')
    .optional()
    .isIn(['New', 'Contacted', 'Closed'])
    .withMessage('Status must be New, Contacted, or Closed'),
];

router.use(protect); // all lead routes are protected

router.route('/').get(getLeads).post(leadValidation, createLead);
router.route('/:id').get(getLead).put(updateValidation, updateLead).delete(deleteLead);

module.exports = router;
