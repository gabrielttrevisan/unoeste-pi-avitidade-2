import query from "./query.js";

export default class LevelDAO {
  async get({ limit = 10, offset = 0 } = {}) {
    if (typeof limit !== "number" || typeof offset !== "number")
      throw TypeError("Limit and offset must be of type 'number'");

    const q = query`SELECT * FROM course_levels LIMIT ${limit} OFFSET ${offset}`;
    const result = await q.run();

    return result;
  }
}
