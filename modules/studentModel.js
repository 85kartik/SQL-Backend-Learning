
const pool = require("../config/db");

const getAllStudents = async () => {
    const result = await pool.query(
        "SELECT * FROM students ORDER BY id ASC"
    );
    return result.rows;
};

const getStudentById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM students WHERE id = $1",
        [id]
    );
    return result.rows[0];
};

const createStudent = async (name, email, age, course) => {
    const result = await pool.query(
        `INSERT INTO students (name, email, age, course)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [name, email, age, course]
    );
    return result.rows[0];
};

const updateStudent = async (id, name, email, age, course) => {
    const result = await pool.query(
        `UPDATE students
         SET name = $1, email = $2, age = $3, course = $4
         WHERE id = $5
         RETURNING *`,
        [name, email, age, course, id]
    );
    return result.rows[0];
};

const deleteStudent = async (id) => {
    const result = await pool.query(
        "DELETE FROM students WHERE id = $1 RETURNING *",
        [id]
    );
    return result.rows[0];
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
