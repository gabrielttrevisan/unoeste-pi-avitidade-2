import CourseEntity from "../db/entities/course.entity.js";

export default class CourseModel {
  #entity = new CourseEntity();

  async get({ limit = 10, offset = 0 } = {}) {
    return await this.#entity.get({ limit, offset });
  }

  /**
   * @param {import("../dto/course.dto.js").default} course
   */
  async create(course) {
    return await this.#entity.create(course);
  }

  /**
   * @param {import("../dto/course.dto.js").default} course
   */
  async update(course) {
    return await this.#entity.update(course);
  }

  async delete(id) {
    return await this.#entity.delete(id);
  }
}
