import CourseController from "../controller/course.contoller.js";

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export default async function handleCourseDeleteRoute(req, res) {
  if (!req.body)
    return res.status(400).json({
      data: null,
      error: {
        code: "BAD_REQUEST",
        message: "Invalid request body",
      },
    });

  const { id } = req.body;

  if (!id || typeof id !== "number" || id <= 0)
    return res.status(400).json({
      data: null,
      error: {
        code: "BAD_REQUEST",
        message: "Invalid body params",
      },
    });

  const controller = new CourseController();
  const success = await controller.delete(id);

  res.status(200).json({
    data: success,
    error: null,
  });
}

handleCourseDeleteRoute.PATH = "/course";
