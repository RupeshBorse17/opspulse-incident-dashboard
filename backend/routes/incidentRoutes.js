const express = require('express');
const router = express.Router();

const {
  createIncident,
  getAllIncidents,
  updateIncident,
  deleteIncident,
} = require('../controllers/incident.controller');

router.post('/', createIncident);
router.get('/', getAllIncidents);
router.patch('/:id', updateIncident);
router.delete('/:id', deleteIncident);

module.exports = router;
