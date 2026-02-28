import CourseEntity from "../db/entities/course.entity.js";

export default class CourseModel {
  #entity = new CourseEntity();

  async get({ limit = 10, offset = 0 } = {}) {
    return await this.#entity.get({ limit, offset });
  }
}
