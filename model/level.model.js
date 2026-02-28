import LevelEntity from "../db/entities/level.entity.js";

export default class LevelModel {
  #entity = new LevelEntity();

  async get({ limit = 10, offset = 0 } = {}) {
    return await this.#entity.get({ limit, offset });
  }
}
