import { useState } from 'react';
import styles from './RecordForm.module.css';

const DEPARTMENTS = ['Engineering','Marketing','Sales','HR','Finance','Legal','Product','Design','Operations','Support'];
const POSITIONS   = ['Manager','Senior Engineer','Junior Engineer','Analyst','Specialist','Director','Coordinator','Lead','Associate','Consultant'];
const STATUSES    = ['Active','Remote','On Leave'];

const EMPTY_FORM = {
  firstName: '', lastName: '', email: '',
  department: '', position: '', status: '',
  salary: '', startDate: '',
};

function validate(data) {
  const errors = {};
  if (!data.firstName.trim())  errors.firstName  = 'First name is required.';
  if (!data.lastName.trim())   errors.lastName   = 'Last name is required.';
  if (!data.email.trim())      errors.email      = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter a valid email address.';
  if (!data.department)        errors.department = 'Department is required.';
  if (!data.position)          errors.position   = 'Position is required.';
  if (!data.status)            errors.status     = 'Status is required.';
  if (!data.salary)            errors.salary     = 'Salary is required.';
  else if (isNaN(Number(data.salary)) || Number(data.salary) <= 0)
    errors.salary = 'Enter a valid positive salary.';
  if (!data.startDate)         errors.startDate  = 'Start date is required.';
  return errors;
}

export default function RecordForm({ record, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    // salary stored as string for the controlled number input
    record ? { ...record, salary: String(record.salary) } : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear the field's error as the user corrects it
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
          <input id="firstName" name="firstName" type="text" autoFocus
            className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
            value={formData.firstName} onChange={handleChange} placeholder="e.g. John" />
          {errors.firstName && <p className={styles.error}>{errors.firstName}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="lastName">Last Name</label>
          <input id="lastName" name="lastName" type="text"
            className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`}
            value={formData.lastName} onChange={handleChange} placeholder="e.g. Smith" />
          {errors.lastName && <p className={styles.error}>{errors.lastName}</p>}
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label className={styles.label} htmlFor="email">Email</label>
          <input id="email" name="email" type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            value={formData.email} onChange={handleChange} placeholder="e.g. john@company.com" />
          {errors.email && <p className={styles.error}>{errors.email}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="department">Department</label>
          <select id="department" name="department"
            className={`${styles.input} ${errors.department ? styles.inputError : ''}`}
            value={formData.department} onChange={handleChange}>
            <option value="">Select department</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.department && <p className={styles.error}>{errors.department}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="position">Position</label>
          <select id="position" name="position"
            className={`${styles.input} ${errors.position ? styles.inputError : ''}`}
            value={formData.position} onChange={handleChange}>
            <option value="">Select position</option>
            {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          {errors.position && <p className={styles.error}>{errors.position}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="status">Status</label>
          <select id="status" name="status"
            className={`${styles.input} ${errors.status ? styles.inputError : ''}`}
            value={formData.status} onChange={handleChange}>
            <option value="">Select status</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <p className={styles.error}>{errors.status}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="salary">Salary ($)</label>
          <input id="salary" name="salary" type="number" min="0"
            className={`${styles.input} ${errors.salary ? styles.inputError : ''}`}
            value={formData.salary} onChange={handleChange} placeholder="e.g. 75000" />
          {errors.salary && <p className={styles.error}>{errors.salary}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="startDate">Start Date</label>
          <input id="startDate" name="startDate" type="date"
            className={`${styles.input} ${errors.startDate ? styles.inputError : ''}`}
            value={formData.startDate} onChange={handleChange} />
          {errors.startDate && <p className={styles.error}>{errors.startDate}</p>}
        </div>

      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn}
          onClick={onCancel} disabled={isLoading}>
          Cancel
        </button>
        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
          {isLoading ? 'Saving...' : record ? 'Save Changes' : 'Add Record'}
        </button>
      </div>
    </form>
  );
}