const express = require("express");

const router = express.Router();

const lessonController = require("../controllers/lessonController");

const validate = require("../middlewares/validateMiddleware");

const {
  validateLesson,
  validateLessonUpdate,
  validateLessonId,
} = require("../validators/lessonValidator");

// CREATE LESSON
router.post(
  "/lessons",
  validate(validateLesson),
  lessonController.createLesson,
);

// GET ALL LESSONS
router.get("/lessons", lessonController.getLessons);

// GET LESSONS BY COURSE ID
router.get("/lessons/course/:course_id", lessonController.getLessonsByCourse);

// GET LESSON BY ID
router.get(
  "/lessons/:id",
  validate(validateLessonId),
  lessonController.getLessonById,
);

// UPDATE LESSON
router.put(
  "/lessons/:id",
  validate(validateLessonId),
  validate(validateLessonUpdate),
  lessonController.updateLesson,
);

// DELETE LESSON
router.delete(
  "/lessons/:id",
  validate(validateLessonId),
  lessonController.deleteLesson,
);

module.exports = router;
