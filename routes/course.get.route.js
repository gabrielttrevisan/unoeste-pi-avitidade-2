import CourseController from "../controller/course.contoller.js";

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export default async function handleCourseGetRoute(req, res) {
  const rawQuery = req.query;
  const limit = parseInt(rawQuery.limit);
  const offset = parseInt(rawQuery.offset);

  if (rawQuery.limit && (isNaN(limit) || limit < 10))
    return res.status(400).json({
      data: null,
      error: {
        code: "BAS_REQUEST",
        message: "Invalid search params",
      },
    });

  if (rawQuery.offset && (isNaN(offset) || offset < 0))
    return res.status(400).json({
      data: null,
      error: {
        code: "BAS_REQUEST",
        message: "Invalid search params",
      },
    });

  const controller = new CourseController();
  const courses = await controller.get({
    limit: isNaN(limit) ? 10 : limit,
    offset: isNaN(offset) ? 0 : offset,
  });

  res.status(200).json({
    data: courses,
    error: null,
  });
}

handleCourseGetRoute.PATH = "/courses";
