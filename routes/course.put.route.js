import CourseController from "../controller/course.contoller.js";
import Course from "../dto/course.dto.js";
import Level from "../dto/level.dto.js";

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export default async function handleCoursePutRoute(req, res) {
  if (!req.body)
    return res.status(400).json({
      data: null,
      error: {
        code: "BAD_REQUEST",
        message: "Invalid request body",
      },
    });

  const {
    id,
    author,
    description,
    duration,
    isHighlight,
    levelId,
    price,
    priceWithDiscount,
    slug,
    spotsAvailable,
    startAt,
    title,
  } = req.body;

  if (
    !id ||
    typeof id !== "number" ||
    id <= 0 ||
    !author ||
    typeof author !== "string" ||
    !description ||
    typeof description !== "string" ||
    !duration ||
    typeof duration !== "string" ||
    typeof isHighlight !== "boolean" ||
    typeof levelId !== "number" ||
    levelId < 1 ||
    typeof price !== "number" ||
    price < 1 ||
    price > 99999 ||
    typeof priceWithDiscount != "number" ||
    priceWithDiscount <= 0 ||
    priceWithDiscount > price ||
    !slug ||
    typeof slug !== "string" ||
    typeof spotsAvailable !== "number" ||
    spotsAvailable <= 0 ||
    spotsAvailable > 999 ||
    !startAt ||
    typeof startAt !== "string" ||
    !title ||
    typeof title !== "string"
  )
    return res.status(400).json({
      data: null,
      error: {
        code: "BAD_REQUEST",
        message: "Invalid body params",
      },
    });

  const controller = new CourseController();
  const success = await controller.update(
    new Course({
      id,
      author,
      description,
      duration,
      isHighlight,
      level: new Level({
        id: levelId,
      }),
      price,
      priceWithDiscount,
      slug,
      spotsAvailable,
      startAt,
      title,
    }),
  );

  res.status(200).json({
    data: success,
    error: null,
  });
}

handleCoursePutRoute.PATH = "/course";
