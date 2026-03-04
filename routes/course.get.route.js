import CourseController from "../controller/course.contoller.js";

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export default async function handleCourseGetRoute(req, res) {
  const rawQuery = req.query;
  const limit = parseInt(rawQuery.limit ?? "10");
  const offset = parseInt(rawQuery.offset ?? "0");

  if (isNaN(limit) || limit < 10 || isNaN(offset) || offset < 0)
    return res.status(400).json({
      data: null,
      error: {
        code: "BAS_REQUEST",
        message: "Invalid search params",
      },
    });

  const controller = new CourseController();
  const courses = await controller.get({ limit, offset });

  res.status(200).json({
    data: courses,
    error: null,
  });
}

handleCourseGetRoute.PATH = "/courses";
