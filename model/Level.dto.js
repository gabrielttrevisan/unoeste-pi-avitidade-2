export default class LevelDTO {
  #id;
  #name;
  #description;

  constructor({ id, name, description }) {
    this.#description = description;
    ((this.#id = id), (this.#name = name));
  }

  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get description() {
    return this.#description;
  }

  equals(level) {
    return level instanceof LevelDTO && this.#id === level.#id;
  }
}
