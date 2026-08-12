import { validateRecord } from '../utils/validateRecord';

const VALID_DATA = {
  firstName:  'Jane',
  lastName:   'Doe',
  email:      'jane@company.com',
  department: 'Engineering',
  position:   'Senior Engineer',
  status:     'Active',
  salary:     '90000',
  startDate:  '2020-06-15',
};

describe('validateRecord', () => {
  it('returns no errors for a fully valid record', () => {
    const errors = validateRecord(VALID_DATA);
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('returns an error for an empty firstName', () => {
    const errors = validateRecord({ ...VALID_DATA, firstName: '' });
    expect(errors.firstName).toBeDefined();
  });

  it('returns an error for an invalid email format', () => {
    const errors = validateRecord({ ...VALID_DATA, email: 'not-an-email' });
    expect(errors.email).toBeDefined();
  });

  it('returns an error for a salary of 0', () => {
    const errors = validateRecord({ ...VALID_DATA, salary: '0' });
    expect(errors.salary).toBeDefined();
  });

  it('returns an error for a negative salary', () => {
    const errors = validateRecord({ ...VALID_DATA, salary: '-5000' });
    expect(errors.salary).toBeDefined();
  });

  it('returns errors for a completely empty object', () => {
    const errors = validateRecord({});
    expect(errors.firstName).toBeDefined();
    expect(errors.lastName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.department).toBeDefined();
    expect(errors.position).toBeDefined();
    expect(errors.status).toBeDefined();
    expect(errors.salary).toBeDefined();
    expect(errors.startDate).toBeDefined();
  });
});
