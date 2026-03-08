import CourseModel from "../model/course.model.js";

export default class CourseController {
  #model = new CourseModel();

  async get({ limit = 10, offset = 0 } = {}) {
    return await this.#model.get({ limit, offset });
  }

  /**
   * @param {import("../dto/course.dto.js").default} course
   */
  async create(dto) {
    return await this.#model.create(dto);
  }

  /**
   * @param {import("../dto/course.dto.js").default} course
   */
  async update(dto) {
    return await this.#model.update(dto);
  }

  /**
   * @param {number} id
   */
  async delete(id) {
    return await this.#model.delete(id);
  }
}
