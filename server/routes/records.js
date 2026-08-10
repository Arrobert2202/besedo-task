const express = require('express');
const router  = express.Router();
const db      = require('../data/db');

function validateRecord(data) {
  const errors = {};
  if (!data.firstName || data.firstName.trim() === '')
    errors.firstName = 'First name is required.';
  if (!data.lastName || data.lastName.trim() === '')
    errors.lastName = 'Last name is required.';
  if (!data.email || data.email.trim() === '')
    errors.email = 'Email is required.';
  if (!data.department || data.department.trim() === '')
    errors.department = 'Department is required.';
  if (!data.position || data.position.trim() === '')
    errors.position = 'Position is required.';
  if (!data.status || data.status.trim() === '')
    errors.status = 'Status is required.';
  if (!data.salary || isNaN(Number(data.salary)))
    errors.salary = 'A valid salary is required.';
  if (!data.startDate || data.startDate.trim() === '')
    errors.startDate = 'Start date is required.';

  // Returns an empty object if valid — callers check Object.keys(errors).length
  return errors;
}

router.get('/', (req, res) => {
  res.json(db.getAll());
});

router.get('/:id', (req, res) => {
  // Radix 10 explicitly prevents octal parsing (e.g. "010" → 8 in some engines)
  const id     = parseInt(req.params.id, 10);
  const record = db.getById(id);

  if (!record) {
    return res.status(404).json({ message: `Record with id ${id} not found.` });
  }

  res.json(record);
});

router.post('/', (req, res) => {
  const errors = validateRecord(req.body);

  if (Object.keys(errors).length > 0) {
    // 422 Unprocessable Entity — the request was well-formed but failed validation.
    // More precise than 400 Bad Request, which implies malformed syntax.
    return res.status(422).json({ errors });
  }

  const newRecord = db.create(req.body);
  res.status(201).json(newRecord);
});

router.put('/:id', (req, res) => {
  const id     = parseInt(req.params.id, 10);
  const errors = validateRecord(req.body);

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({ errors });
  }

  const updated = db.update(id, req.body);

  if (!updated) {
    return res.status(404).json({ message: `Record with id ${id} not found.` });
  }

  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const id      = parseInt(req.params.id, 10);
  const deleted = db.remove(id);

  if (!deleted) {
    return res.status(404).json({ message: `Record with id ${id} not found.` });
  }

  // 204 No Content — success, but nothing to return in the body
  res.status(204).send();
});

module.exports = router;