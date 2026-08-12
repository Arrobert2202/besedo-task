const express = require('express');
const router  = express.Router();
const db      = require('../data/db');

// Validate the fields that every record must have. Returns a map of
// fieldName → error message; an empty object means the data is valid.
function validateRecord(data) {
  const errors = {};

  if (!data.firstName || data.firstName.trim() === '')
    errors.firstName = 'First name is required.';
  if (!data.lastName || data.lastName.trim() === '')
    errors.lastName = 'Last name is required.';
  if (!data.email || data.email.trim() === '')
    errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter a valid email address.';
  if (!data.department || data.department.trim() === '')
    errors.department = 'Department is required.';
  if (!data.position || data.position.trim() === '')
    errors.position = 'Position is required.';
  if (!data.status || data.status.trim() === '')
    errors.status = 'Status is required.';
  if (!data.salary || isNaN(Number(data.salary)) || Number(data.salary) <= 0)
    errors.salary = 'A valid positive salary is required.';
  if (!data.startDate || data.startDate.trim() === '')
    errors.startDate = 'Start date is required.';

  return errors;
}

// GET /api/records
router.get('/', (req, res) => {
  res.json(db.getAll());
});

// GET /api/records/:id
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid ID.' });

  const record = db.getById(id);
  if (!record) return res.status(404).json({ message: `Record ${id} not found.` });

  res.json(record);
});

// POST /api/records
// Returns 422 (Unprocessable Entity) for validation failures rather than
// 400, because the request itself is well-formed — the data just doesn't
// pass business rules.
router.post('/', (req, res) => {
  const errors = validateRecord(req.body);
  if (Object.keys(errors).length > 0) return res.status(422).json({ errors });

  const newRecord = db.create(req.body);
  res.status(201).json(newRecord);
});

// PUT /api/records/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid ID.' });

  const errors = validateRecord(req.body);
  if (Object.keys(errors).length > 0) return res.status(422).json({ errors });

  const updated = db.update(id, req.body);
  if (!updated) return res.status(404).json({ message: `Record ${id} not found.` });

  res.json(updated);
});

// DELETE /api/records/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid ID.' });

  const deleted = db.remove(id);
  if (!deleted) return res.status(404).json({ message: `Record ${id} not found.` });

  res.status(204).send();
});

module.exports = router;
