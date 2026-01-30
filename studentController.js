const pool = require('../db');

async function listStudents(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM students');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getStudent(req, res) {
  const id = req.params.id;
  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Student not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function createStudent(req, res) {
  const { name, age, email } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
  try {
    const [result] = await pool.query('INSERT INTO students (name, age, email) VALUES (?, ?, ?)', [name, age || null, email]);
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function updateStudent(req, res) {
  const id = req.params.id;
  const { name, age, email } = req.body;
  try {
    const [result] = await pool.query('UPDATE students SET name = COALESCE(?, name), age = COALESCE(?, age), email = COALESCE(?, email) WHERE id = ?', [name, age, email, id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Student not found' });
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function deleteStudent(req, res) {
  const id = req.params.id;
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  listStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent
};
