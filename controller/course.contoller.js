import Level from "../dto/level.dto.js";
import CourseModel from "../model/course.model.js";

export default class CourseController {
  constructor() {
    this.get = this.get.bind(this);
    this.create = this.create.bind(this);
    this.delete = this.delete.bind(this);
    this.update = this.update.bind(this);
  }

  /**
   * @param {import("express").Request} req
   * @param {import("express").Response} res
   * @returns
   */
  async get(req, res) {
    const rawQuery = req.query;
    const limit = parseInt(rawQuery.limit ?? "10");
    const offset = parseInt(rawQuery.offset ?? "0");

    if (isNaN(limit) || limit < 10 || isNaN(offset) || offset < 0)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Invalid search params",
        },
      });

    const courses = await new CourseModel().get({ limit, offset });

    res.status(200).json({
      data: courses,
      error: null,
    });
  }

  /**
   * @param {import("express").Request} req
   * @param {import("express").Response} res
   * @returns
   */
  async create(req, res) {
    if (!req.body)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Invalid request body",
        },
      });

    const {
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
      priceWithDiscount < 0 ||
      priceWithDiscount > price ||
      !slug ||
      typeof slug !== "string" ||
      typeof spotsAvailable !== "number" ||
      spotsAvailable < 0 ||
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

    const course = await new CourseModel({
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
    }).create();

    res.status(200).json({
      data: course,
      error: null,
    });
  }

  /**
   * @param {import("express").Request} req
   * @param {import("express").Response} res
   * @returns
   */
  async update(req, res) {
    if (!req.params)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Course identifier not provided",
        },
      });

    if (!req.body)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Invalid request body",
        },
      });

    const { id } = req.params;
    const parsedId = id ? parseInt(id) : undefined;

    const {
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
      !parsedId ||
      typeof parsedId !== "number" ||
      parsedId <= 0 ||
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
          message: "Invalid body content",
        },
      });

    const success = await new CourseModel({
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
    }).update();

    res.status(200).json({
      data: success,
      error: null,
    });
  }

  /**
   * @param {import("express").Request} req
   * @param {import("express").Response} res
   * @returns
   */
  async delete(req, res) {
    if (!req.params)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Course identifier not provided",
        },
      });

    const { id } = req.params;
    const parsedId = id ? parseInt(id) : undefined;

    if (!parsedId || typeof parsedId !== "number" || parsedId <= 0)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Invalid body params",
        },
      });

    const success = await new CourseModel({ id }).delete();

    res.status(200).json({
      data: success,
      error: null,
    });
  }
}
