const lessonModel = require("../models/lessonModel");

const { successResponse, errorResponse } = require("../utils/responseHandler");

// CREATE LESSON
const createLesson = async (req, res, next) => {
  try {
    const lesson = await lessonModel.createLesson(req.body);

    return successResponse(res, 201, "Lesson created successfully", lesson);
  } catch (error) {
    next(error);
  }
};

// GET ALL LESSONS
const getLessons = async (req, res, next) => {
  try {
    const lessons = await lessonModel.getLessons();

    return successResponse(res, 200, "Lessons fetched successfully", lessons);
  } catch (error) {
    next(error);
  }
};

const getLessonsByCourse = async (req, res, next) => {
  try {
    const lessons = await lessonModel.getLessonsByCourse(req.params.course_id);

    return successResponse(res, 200, "Lessons fetched successfully", lessons);
  } catch (error) {
    next(error);
  }
};

// GET LESSON BY ID
const getLessonById = async (req, res, next) => {
  try {
    const lesson = await lessonModel.getLessonById(req.params.id);

    if (!lesson) {
      return errorResponse(res, 404, "Lesson not found");
    }

    return successResponse(res, 200, "Lesson fetched successfully", lesson);
  } catch (error) {
    next(error);
  }
};

// UPDATE LESSON
const updateLesson = async (req, res, next) => {
  try {
    const lesson = await lessonModel.updateLesson(req.params.id, req.body);

    if (!lesson) {
      return errorResponse(res, 404, "Lesson not found");
    }

    return successResponse(res, 200, "Lesson updated successfully", lesson);
  } catch (error) {
    next(error);
  }
};

// DELETE LESSON
const deleteLesson = async (req, res, next) => {
  try {
    const lesson = await lessonModel.deleteLesson(req.params.id);

    if (!lesson) return errorResponse(res, 404, "Lesson not found");

    return successResponse(res, 200, "Lesson deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
  getLessonsByCourse,
};
