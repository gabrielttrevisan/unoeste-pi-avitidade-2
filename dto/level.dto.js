export default class Level {
  /** @type {bigint} */
  #id;
  /** @type {string} */
  #name;
  /** @type {string|null} */
  #description;

  constructor({ id, name, description }) {
    this.#description = description;
    this.#id = BigInt(id);
    this.#name = name;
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
    return level instanceof Level && this.#id === level.#id;
  }

  toString() {
    const desc = this.#description ? `"${this.#description}"` : "null";

    return `{"id":${this.#id}, "name":"${this.#name}", "description":${desc}}`;
  }
}
