const request = require('supertest');
const app     = require('../app');

const VALID_RECORD = {
  firstName:  'Jane',
  lastName:   'Doe',
  email:      'jane.doe@company.com',
  department: 'Engineering',
  position:   'Senior Engineer',
  status:     'Active',
  salary:     90000,
  startDate:  '2020-06-15',
};

describe('GET /api/records', () => {
  it('returns 200 and an array of records', async () => {
    const res = await request(app).get('/api/records');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('POST /api/records', () => {
  it('returns 201 and the created record on valid data', async () => {
    const res = await request(app)
      .post('/api/records')
      .send(VALID_RECORD);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      firstName: 'Jane',
      lastName:  'Doe',
      email:     'jane.doe@company.com',
    });
    expect(res.body.id).toBeDefined();
  });

  it('returns 422 when required fields are missing', async () => {
    const res = await request(app)
      .post('/api/records')
      .send({ firstName: 'Incomplete' });
    expect(res.status).toBe(422);
    expect(res.body.errors).toBeDefined();
    expect(res.body.errors.lastName).toBeDefined();
    expect(res.body.errors.email).toBeDefined();
  });
});

describe('PUT /api/records/:id', () => {
  let createdId;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/records')
      .send(VALID_RECORD);
    createdId = res.body.id;
  });

  it('returns 200 and the updated record on valid data', async () => {
    const res = await request(app)
      .put(`/api/records/${createdId}`)
      .send({ ...VALID_RECORD, firstName: 'Updated' });
    expect(res.status).toBe(200);
    expect(res.body.firstName).toBe('Updated');
    expect(res.body.id).toBe(createdId);
  });

  it('returns 404 for an unknown id', async () => {
    const res = await request(app)
      .put('/api/records/999999')
      .send(VALID_RECORD);
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/records/:id', () => {
  let createdId;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/records')
      .send(VALID_RECORD);
    createdId = res.body.id;
  });

  it('returns 204 on successful deletion', async () => {
    const res = await request(app).delete(`/api/records/${createdId}`);
    expect(res.status).toBe(204);
  });

  it('returns 404 for an unknown id', async () => {
    const res = await request(app).delete('/api/records/999999');
    expect(res.status).toBe(404);
  });

  it('returns 400 for a non-numeric id', async () => {
    const res = await request(app).delete('/api/records/abc');
    expect(res.status).toBe(400);
  });
});
