export default class Level {
  /** @type {number} */
  id;
  /** @type {string} */
  name;
  /** @type {string|null} */
  description;

  constructor({ id, name, description }) {
    this.description = description;
    this.id = id;
    this.name = name;
  }

  equals(level) {
    return level instanceof Level && this.id === level.id;
  }

  toString() {
    const desc = this.description ? `"${this.description}"` : "null";

    return `{"id":${this.id}, "name":"${this.name}", "description":${desc}}`;
  }
}
