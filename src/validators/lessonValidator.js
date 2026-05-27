const { body, param } = require("express-validator");

const validateLesson = [
  body("course_id")
    .notEmpty()
    .withMessage("Course ID is required")
    .isInt()
    .withMessage("Course ID must be an integer"),

  body("title").notEmpty().withMessage("Lesson title is required"),

  body("content").notEmpty().withMessage("Content is required"),

  body("order_index")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Order index must be a positive integer"),

  body("duration_min")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Duration must be a positive integer"),
];

const validateLessonId = [
  param("id")
    .notEmpty()
    .withMessage("Lesson ID is required")
    .isInt({ min: 1 })
    .withMessage("Lesson ID must be an integer"),
];

const validateLessonUpdate = [
  body("title")
    .optional()
    .notEmpty()
    .withMessage("Lesson title cannot be empty"),

  body("content").optional().notEmpty().withMessage("Content cannot be empty"),

  body("order_index")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Order index must be a positive integer"),

  body("duration_min")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Duration must be a positive integer"),
];

module.exports = {
  validateLesson,
  validateLessonUpdate,
  validateLessonId,
};
