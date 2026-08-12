import { useState, useEffect, useRef } from 'react';
import { validateRecord as validate } from '../../utils/validateRecord';
import styles from './RecordForm.module.css';

const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Legal', 'Product', 'Design', 'Operations', 'Support'];

const POSITIONS_BY_DEPARTMENT = {
  Engineering: ['Engineering Manager', 'Senior Engineer', 'Junior Engineer', 'Lead Engineer', 'DevOps Engineer'],
  Marketing:   ['Marketing Manager', 'Marketing Specialist', 'Content Strategist', 'SEO Analyst', 'Brand Coordinator'],
  Sales:       ['Sales Manager', 'Account Executive', 'Sales Representative', 'Business Development Lead', 'Sales Coordinator'],
  HR:          ['HR Manager', 'HR Business Partner', 'Recruiter', 'People Operations Specialist', 'Talent Coordinator'],
  Finance:     ['Finance Manager', 'Financial Analyst', 'Accountant', 'Controller', 'Finance Associate'],
  Legal:       ['General Counsel', 'Legal Counsel', 'Paralegal', 'Compliance Officer', 'Legal Associate'],
  Product:     ['Product Manager', 'Senior Product Manager', 'Product Analyst', 'Product Owner', 'Associate Product Manager'],
  Design:      ['Design Lead', 'Senior UX Designer', 'UX Designer', 'UI Designer', 'Design Researcher'],
  Operations:  ['Operations Manager', 'Operations Analyst', 'Process Specialist', 'Operations Coordinator', 'Director of Operations'],
  Support:     ['Support Manager', 'Senior Support Specialist', 'Support Specialist', 'Technical Support Engineer', 'Customer Success Manager'],
};

const STATUSES = ['Active', 'Remote', 'On Leave'];

const EMPTY_FORM = {
  firstName: '', lastName: '', email: '',
  department: '', position: '', status: '',
  salary: '', startDate: '',
};

/**
 * A custom accessible select dropdown that renders its list inside the standard document flow
 * rather than as a native OS picker. This prevents the list from clipping or escaping 
 * the modal's stacking context, particularly on mobile devices.
 * 
 * @param {Object} props
 * @param {string} [props.id] - Element ID for label association.
 * @param {string} props.name - Field name for change events.
 * @param {string} props.value - Current selected value.
 * @param {Array<string>} props.options - List of dropdown options.
 * @param {Function} props.onChange - Event handler for selection changes.
 * @param {string} props.placeholder - Default text when no value is selected.
 * @param {boolean} [props.hasError] - Applies error styling if true.
 * @param {boolean} [props.disabled] - Disables the dropdown.
 * @param {boolean} [props.dropUp] - Forces the dropdown list to render upwards.
 */
export function CustomSelect({ id, name, value, options, onChange, placeholder, hasError, disabled, dropUp }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function select(option) {
    onChange({ target: { name, value: option } });
    setOpen(false);
  }

  const displayed = value || placeholder;

  return (
    <div
      ref={ref}
      className={`${styles.customSelect} ${hasError ? styles.inputError : ''} ${disabled ? styles.customSelectDisabled : ''}`}
    >
      <button
        id={id}
        type="button"
        className={styles.customSelectTrigger}
        onClick={() => !disabled && setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-disabled={disabled}
      >
        <span className={value ? styles.customSelectValue : styles.customSelectPlaceholder}>
          {displayed}
        </span>
        <span className={`${styles.customSelectArrow} ${open ? styles.customSelectArrowOpen : ''}`}>
          ▾
        </span>
      </button>

      {open && (
        <ul className={`${styles.customSelectList} ${dropUp ? styles.customSelectListUp : ''}`} role="listbox">
          {options.map(option => (
            <li
              key={option}
              role="option"
              aria-selected={option === value}
              className={`${styles.customSelectOption} ${option === value ? styles.customSelectOptionSelected : ''}`}
              onMouseDown={() => select(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS   = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const YEARS  = Array.from({ length: 20 }, (_, i) => String(2035 - i));

/**
 * A compound custom date picker composed of three `CustomSelect` instances.
 * Circumvents issues with native `<input type="date">` on mobile browsers 
 * escaping the modal DOM or behaving inconsistently.
 * 
 * @param {Object} props
 * @param {string} props.id - Element ID for label association (passed to the Day dropdown).
 * @param {string} props.value - Current full date string (YYYY-MM-DD).
 * @param {Function} props.onChange - Event handler triggered only when all 3 parts are selected.
 * @param {boolean} [props.hasError] - Applies error styling if true.
 */
function CustomDatePicker({ id, value, onChange, hasError }) {
  const [parts, setParts] = useState(() => {
    if (value) {
      const [y, m, d] = value.split('-');
      return { year: y, month: m, day: d };
    }
    return { year: '', month: '', day: '' };
  });

  useEffect(() => {
    if (!value) {
      setParts({ year: '', month: '', day: '' });
    } else {
      const [y, m, d] = value.split('-');
      setParts({ year: y, month: m, day: d });
    }
  }, [value]);

  function handlePart(part, val) {
    const newParts = { ...parts, [part]: val };
    setParts(newParts);
    if (newParts.year && newParts.month && newParts.day) {
      onChange({ target: { name: 'startDate', value: `${newParts.year}-${newParts.month}-${newParts.day}` } });
    } else {
      onChange({ target: { name: 'startDate', value: '' } });
    }
  }

  const selectedMonth = parts.month ? MONTHS[parseInt(parts.month, 10) - 1] : '';

  return (
    <div className={styles.datePicker}>
      <CustomSelect
        id={id}
        name="startDate-day"
        value={parts.day}
        options={DAYS}
        placeholder="Day"
        onChange={(e) => handlePart('day', e.target.value)}
        hasError={hasError}
        dropUp
      />
      <CustomSelect
        name="startDate-month"
        value={selectedMonth}
        options={MONTHS}
        placeholder="Month"
        onChange={(e) => {
          const idx = String(MONTHS.indexOf(e.target.value) + 1).padStart(2, '0');
          handlePart('month', idx);
        }}
        hasError={hasError}
        dropUp
      />
      <CustomSelect
        name="startDate-year"
        value={parts.year}
        options={YEARS}
        placeholder="Year"
        onChange={(e) => handlePart('year', e.target.value)}
        hasError={hasError}
        dropUp
      />
    </div>
  );
}

/**
 * The main form for creating or editing an employee record.
 * Handles local controlled state and delegates validation to the parent component.
 * 
 * @param {Object} props
 * @param {Object|null} props.record - The existing record to edit, or null for a new record.
 * @param {Function} props.onSubmit - Callback invoked with valid form data.
 * @param {Function} props.onCancel - Callback to close the form without saving.
 * @param {boolean} props.isLoading - Whether a submission is currently in progress.
 */
export default function RecordForm({ record, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    record ? { ...record, salary: String(record.salary) } : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    const extra = name === 'department' ? { position: '' } : {};
    setFormData(prev => ({ ...prev, [name]: value, ...extra }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({ ...formData, salary: Number(formData.salary) });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="firstName">First Name</label>
          <input
            id="firstName" name="firstName" type="text" autoFocus
            autoComplete="given-name"
            className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
            value={formData.firstName} onChange={handleChange}
            placeholder="e.g. John"
          />
          {errors.firstName && <p className={styles.error}>{errors.firstName}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="lastName">Last Name</label>
          <input
            id="lastName" name="lastName" type="text"
            autoComplete="family-name"
            className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`}
            value={formData.lastName} onChange={handleChange}
            placeholder="e.g. Smith"
          />
          {errors.lastName && <p className={styles.error}>{errors.lastName}</p>}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label className={styles.label} htmlFor="email">Email</label>
          <input
            id="email" name="email" type="email"
            autoComplete="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            value={formData.email} onChange={handleChange}
            placeholder="e.g. john@company.com"
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="department">Department</label>
          <CustomSelect
            id="department"
            name="department"
            value={formData.department}
            options={DEPARTMENTS}
            placeholder="Select department"
            onChange={handleChange}
            hasError={!!errors.department}
          />
          {errors.department && <p className={styles.error}>{errors.department}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="position">Position</label>
          <CustomSelect
            id="position"
            name="position"
            value={formData.position}
            options={POSITIONS_BY_DEPARTMENT[formData.department] ?? []}
            placeholder={formData.department ? 'Select position' : 'Select a department first'}
            onChange={handleChange}
            hasError={!!errors.position}
            disabled={!formData.department}
          />
          {errors.position && <p className={styles.error}>{errors.position}</p>}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label className={styles.label} htmlFor="status">Status</label>
          <CustomSelect
            id="status"
            name="status"
            value={formData.status}
            options={STATUSES}
            placeholder="Select status"
            onChange={handleChange}
            hasError={!!errors.status}
          />
          {errors.status && <p className={styles.error}>{errors.status}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="salary">Salary ($)</label>
          <input
            id="salary" name="salary" type="number" min="0"
            className={`${styles.input} ${errors.salary ? styles.inputError : ''}`}
            value={formData.salary} onChange={handleChange}
            placeholder="e.g. 75000"
          />
          {errors.salary && <p className={styles.error}>{errors.salary}</p>}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label className={styles.label} htmlFor="startDate">Start Date</label>
          <CustomDatePicker
            id="startDate"
            value={formData.startDate}
            onChange={handleChange}
            hasError={!!errors.startDate}
          />
          {errors.startDate && <p className={styles.error}>{errors.startDate}</p>}
        </div>

      </div>

      <div className={styles.actions}>
        <button
          type="button" className={styles.cancelBtn}
          onClick={onCancel} disabled={isLoading}
        >
          Cancel
        </button>
        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
          {isLoading ? 'Saving…' : record ? 'Save Changes' : 'Add Record'}
        </button>
      </div>
    </form>
  );
}
