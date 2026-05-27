const pool = require("../config/db");

// CREATE LESSON
const createLesson = async (data) => {
  const { course_id, title, content, order_index = 1, duration_min } = data;

  const result = await pool.query(
    `INSERT INTO lessons
    (course_id, title, content, order_index, duration_min)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *`,
    [course_id, title, content, order_index, duration_min],
  );

  const lesson = result.rows[0];

  return {
    lesson_id: lesson.id,
    course_id: lesson.course_id,
    title: lesson.title,
    content: lesson.content,
    order_index: lesson.order_index,
    duration_min: lesson.duration_min,
    created_at: lesson.created_at,
  };
};

// GET ALL LESSONS
const getLessons = async () => {
  const result = await pool.query(
    `SELECT
      id AS lesson_id,
      course_id,
      title,
      content,
      order_index,
      duration_min,
      created_at
     FROM lessons
     ORDER BY order_index ASC`,
  );

  return result.rows;
};

// GET LESSON BY ID
const getLessonById = async (id) => {
  const result = await pool.query(
    `SELECT
      id AS lesson_id,
      course_id,
      title,
      content,
      order_index,
      duration_min,
      created_at
     FROM lessons
     WHERE id = $1`,
    [id],
  );

  return result.rows[0];
};

// UPDATE LESSON
const updateLesson = async (id, data) => {
  const { title, content, order_index = 1, duration_min } = data;

  const result = await pool.query(
    `UPDATE lessons
     SET title = $1,
         content = $2,
         order_index = $3,
         duration_min = $4
     WHERE id = $5
     RETURNING *`,
    [title, content, order_index, duration_min, id],
  );

  if (!result.rows[0]) return null;

  const lesson = result.rows[0];

  return {
    lesson_id: lesson.id,
    course_id: lesson.course_id,
    title: lesson.title,
    content: lesson.content,
    order_index: lesson.order_index,
    duration_min: lesson.duration_min,
    created_at: lesson.created_at,
  };
};

// DELETE LESSON
const deleteLesson = async (id) => {
  const result = await pool.query(
    "DELETE FROM lessons WHERE id = $1 RETURNING *",
    [id],
  );
  if (!result.rows[0]) return null;

  return result.rows[0];
};

const getLessonsByCourse = async (course_id) => {
  const result = await pool.query(
    `SELECT

      id AS lesson_id,
      course_id,
      title,            
      content,
      order_index,
      duration_min,
      created_at
     FROM lessons
     WHERE course_id = $1
     ORDER BY order_index ASC`,
    [course_id],
  );

  return result.rows;
};

module.exports = {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
  getLessonsByCourse,
};
