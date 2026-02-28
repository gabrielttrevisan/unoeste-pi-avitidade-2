import query from "./query.js";

export default class CourseEntity {
  async get({ limit = 10, offset = 0 } = 0) {
    if (typeof limit !== "number" || typeof offset !== "number")
      throw TypeError("Limit and offset must be of type 'number'");

    const q = query`
        SELECT
            C.*,
            CL.name as level_name,
            CL.description as level_desc
        FROM courses AS C
        INNER JOIN course_levels AS CL
        LIMIT ${limit} 
        OFFSET ${offset}`;
    const result = await q.run();

    return result;
  }
}
