import CourseModel from "../model/course.model.js";

export default class CourseController {
  #model = new CourseModel();

  async get({ limit = 10, offset = 0 } = {}) {
    return await this.#model.get({ limit, offset });
  }
}
