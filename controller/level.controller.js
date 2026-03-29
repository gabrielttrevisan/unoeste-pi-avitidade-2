import LevelModel from "../model/level.model.js";

export default class LevelController {
  constructor() {
    this.get = this.get.bind(this);
  }

  /**
   * @param {import("express").Request} req
   * @param {import("express").Response} res
   * @returns
   */
  async get(req, res) {
    const rawQuery = req.query;
    const limit = parseInt(rawQuery.limit ?? "1000");
    const offset = parseInt(rawQuery.offset ?? "0");

    if (isNaN(limit) || limit < 10 || isNaN(offset) || offset < 0)
      return res.status(400).json({
        data: null,
        error: {
          code: "BAD_REQUEST",
          message: "Invalid search params",
        },
      });

    const levels = await new LevelModel().get({ limit, offset });

    res.status(200).json({
      data: levels,
      error: null,
    });
  }
}
