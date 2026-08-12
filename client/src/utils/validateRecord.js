/**
 * Validates employee record data against business rules.
 * 
 * @param {Object} data - The record payload to validate.
 * @returns {Object} A map of fieldName to error message. An empty object indicates valid data.
 */
export function validateRecord(data) {
  const errors = {};

  if (!data.firstName?.trim())
    errors.firstName = 'First name is required.';

  if (!data.lastName?.trim())
    errors.lastName = 'Last name is required.';

  if (!data.email?.trim())
    errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter a valid email address.';

  if (!data.department)
    errors.department = 'Department is required.';

  if (!data.position)
    errors.position = 'Position is required.';

  if (!data.status)
    errors.status = 'Status is required.';

  if (!data.salary)
    errors.salary = 'Salary is required.';
  else if (isNaN(Number(data.salary)) || Number(data.salary) <= 0)
    errors.salary = 'Enter a valid positive salary.';

  if (!data.startDate)
    errors.startDate = 'Start date is required.';

  return errors;
}
