// In-memory data store. All data is lost on server restart — intentional
// for this project. If persistence is needed, swap the arrays below for
// a real database and keep the same exported interface.

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer',
  'Michael', 'Linda', 'William', 'Barbara', 'David', 'Susan',
  'Richard', 'Jessica', 'Joseph', 'Sarah', 'Thomas', 'Karen',
  'Charles', 'Lisa',
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia',
  'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez',
  'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore',
  'Jackson', 'Martin',
];

const departments = [
  'Engineering', 'Marketing', 'Sales', 'HR',
  'Finance', 'Legal', 'Product', 'Design', 'Operations', 'Support',
];

// Positions are scoped per department so the seeded data looks realistic.
const positionsByDepartment = {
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

const statuses = ['Active', 'Remote', 'On Leave'];

function generateRecord(id) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName  = lastNames[Math.floor(Math.random() * lastNames.length)];

  const startYear  = Math.floor(Math.random() * 10) + 2015;
  const startMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const startDay   = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');

  const department = departments[Math.floor(Math.random() * departments.length)];
  const pool       = positionsByDepartment[department];
  const position   = pool[Math.floor(Math.random() * pool.length)];

  return {
    id,
    firstName,
    lastName,
    email:      `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@company.com`,
    department,
    position,
    status:     statuses[Math.floor(Math.random() * statuses.length)],
    salary:     Math.floor(Math.random() * 80000) + 40000,
    startDate:  `${startYear}-${startMonth}-${startDay}`,
  };
}

let records = Array.from({ length: 200 }, (_, i) => generateRecord(i + 1));

// Counter starts above the seeded range so new IDs never clash with
// existing ones after records are deleted and re-created.
let nextId = 201;

const getAll  = ()     => [...records];
const getById = (id)   => records.find(r => r.id === id);

const create = (data) => {
  const newRecord = { id: nextId++, ...data };
  records.push(newRecord);
  return newRecord;
};

const update = (id, data) => {
  const index = records.findIndex(r => r.id === id);
  if (index === -1) return null;

  // Merge in the new data but always restore the original id — we don't
  // want clients to be able to reassign record identifiers.
  records[index] = { ...records[index], ...data, id };
  return records[index];
};

const remove = (id) => {
  const index = records.findIndex(r => r.id === id);
  if (index === -1) return false;
  records.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
