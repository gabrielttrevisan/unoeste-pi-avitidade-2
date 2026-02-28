import Level from "../dto/Level.dto.js";
import query from "./query.js";

export default class LevelEntity {
  async get({ limit = 10, offset = 0 } = {}) {
    if (typeof limit !== "number" || typeof offset !== "number")
      throw TypeError("Limit and offset must be of type 'number'");

    const q = query`SELECT * FROM course_levels LIMIT ${limit} OFFSET ${offset}`;
    const results = await q.run();

    return results.map((result) => new Level(result));
  }
}
