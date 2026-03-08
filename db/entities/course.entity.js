import Course from "../../dto/course.dto.js";
import Level from "../../dto/level.dto.js";
import CourseReview from "../../dto/course-review.dto.js";
import query from "../core/query.js";
import exec from "../core/exec.js";

export default class CourseEntity {
  async get({ limit = 10, offset = 0 } = 0) {
    if (typeof limit !== "number" || typeof offset !== "number")
      throw TypeError("Limit and offset must be of type 'number'");

    const q = query`
      SELECT
            C.*,
            CL.name AS level_name,
            CL.description AS level_desc,
            COUNT(CR.course_id) AS reviews_count,
            AVG(CR.stars) AS reviews_avg
        FROM courses AS C
	        INNER JOIN course_levels AS CL 
            ON CL.id = C.level_id
	        LEFT JOIN course_review AS CR
            ON CR.course_id = C.id
	      GROUP BY C.id, level_name, level_desc
        LIMIT ${limit}
        OFFSET ${offset};`;
    const results = await q.run();

    return results.map((result) =>
      new Course({
        id: result.id,
        author: result.author,
        description: result.description,
        duration: result.duration,
        isHighlight: result.highlight,
        level: new Level({
          id: result.level_id,
          description: result.level_desc,
          name: result.level_name,
        }),
        price: result.price,
        priceWithDiscount: result.price_with_discount,
        review: new CourseReview({
          count: result.reviews_count,
          average: result.reviews_avg,
        }),
        spotsAvailable: result.spots_available,
        startAt: result.start_at,
        slug: result.slug,
        title: result.title,
      }).serialize(),
    );
  }

  /**
   * @param {import("../../dto/course.dto.js").default} course
   */
  async create(course) {
    const sql = exec`
      INSERT INTO courses (
        slug, author, price_with_discount,
        price, start_at, duration, highlight,
        spots_available, description, level_id,
        title
      ) VALUES (
         ${course.slug}, ${course.author}, 
         ${course.priceWithDiscount}, ${course.price}, 
         ${course.startAt}, ${course.duration}, 
         ${course.isHighlight}, ${course.spotsAvailable}, 
         ${course.description}, ${course.level.id},
         ${course.title}
      )
    `;
    const result = await sql.run();

    return course.withId(result.insertId).serialize();
  }

  /**
   * @param {import("../../dto/course.dto.js").default} course
   */
  async update(course) {
    const sql = exec`
      UPDATE courses 
      SET
        slug=${course.slug}, author=${course.author}, 
        price_with_discount=${course.priceWithDiscount},
        price=${course.price}, start_at=${course.startAt}, 
        duration=${course.duration}, highlight=${course.isHighlight},
        spots_available=${course.spotsAvailable}, 
        description=${course.description}, level_id=${course.level.id},
        title=${course.title}
      WHERE ID = ${course.id}
    `;
    const result = await sql.run();

    return result.affectedRows !== 1 ? false : true;
  }

  async delete(id) {
    const sql = exec`
      DELETE FROM courses WHERE id = ${id}
    `;
    const result = await sql.run();

    return result.affectedRows !== 1 ? false : true;
  }
}
