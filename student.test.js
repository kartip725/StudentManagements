const request = require('supertest');
const { expect } = require('chai');
const app = require('../src/app');
const pool = require('../src/db');

describe('Student API', function () {
  let createdId;

  before(async function () {
    // ensure DB has some data (if DB available)
    try {
      await pool.query('DELETE FROM students');
      await pool.query('INSERT INTO students (name, age, email) VALUES ?', [[
        ['Test User', 21, 'testuser@example.com']
      ]]);
    } catch (err) {
      this.skip();
    }
  });

  after(async function () {
    try { await pool.end(); } catch (e) {}
  });

  it('lists students', async function () {
    const res = await request(app).get('/students').expect(200);
    expect(res.body).to.be.an('array');
  });

  it('creates a student', async function () {
    const res = await request(app).post('/students').send({ name: 'New One', age: 18, email: 'newone@example.com' }).expect(201);
    expect(res.body).to.include({ name: 'New One', age: 18, email: 'newone@example.com' });
    createdId = res.body.id;
  });

  it('gets a student', async function () {
    const res = await request(app).get(`/students/${createdId}`).expect(200);
    expect(res.body).to.include({ id: createdId });
  });

  it('updates a student', async function () {
    const res = await request(app).put(`/students/${createdId}`).send({ age: 19 }).expect(200);
    expect(res.body).to.include({ id: createdId, age: 19 });
  });

  it('deletes a student', async function () {
    await request(app).delete(`/students/${createdId}`).expect(200);
    await request(app).get(`/students/${createdId}`).expect(404);
  });
});
