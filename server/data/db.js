const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer',
  'Michael', 'Linda', 'William', 'Barbara', 'David', 'Susan',
  'Richard', 'Jessica', 'Joseph', 'Sarah', 'Thomas', 'Karen',
  'Charles', 'Lisa'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia',
  'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez',
  'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore',
  'Jackson', 'Martin'
];

const departments = [
  'Engineering', 'Marketing', 'Sales', 'HR',
  'Finance', 'Legal', 'Product', 'Design', 'Operations', 'Support'
];

const positions = [
  'Manager', 'Senior Engineer', 'Junior Engineer', 'Analyst',
  'Specialist', 'Director', 'Coordinator', 'Lead', 'Associate', 'Consultant'
];

const statuses = ['Active', 'Remote', 'On Leave'];

function generateRecord(id) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName  = lastNames[Math.floor(Math.random() * lastNames.length)];

  const startYear  = Math.floor(Math.random() * 10) + 2015;
  // padStart ensures single-digit months/days are zero-padded (e.g. "03" not "3")
  const startMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const startDay   = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');

  return {
    id,
    firstName,
    lastName,
    email:      `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@company.com`,
    department: departments[Math.floor(Math.random() * departments.length)],
    position:   positions[Math.floor(Math.random() * positions.length)],
    status:     statuses[Math.floor(Math.random() * statuses.length)],
    salary:     Math.floor(Math.random() * 80000) + 40000,
    startDate:  `${startYear}-${startMonth}-${startDay}`,
  };
}

let records = Array.from({ length: 200 }, (_, i) => generateRecord(i + 1));

// Start at 201 so it never collides with a seeded record ID
let nextId = 201;

const getAll  = ()       => records;
const getById = (id)     => records.find(r => r.id === id);

const create  = (data)   => {
  const newRecord = { id: nextId++, ...data };
  records.push(newRecord);
  return newRecord;
};

const update  = (id, data) => {
  const index = records.findIndex(r => r.id === id);
  if (index === -1) return null;
  // Spread existing record first, then override with new data,
  // then force the original id back — prevents the client from changing it
  records[index] = { ...records[index], ...data, id };
  return records[index];
};

const remove  = (id)     => {
  const index = records.findIndex(r => r.id === id);
  if (index === -1) return false;
  records.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };