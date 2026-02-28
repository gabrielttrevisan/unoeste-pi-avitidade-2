export default class CourseReview {
  /** @type {number} */
  #count;
  /** @type {number} */
  #average;

  constructor({ count, average }) {
    this.#count = parseInt(count);
    this.#average = parseFloat(average);
  }

  get count() {
    return this.#count;
  }

  get average() {
    return this.#average;
  }

  serialize() {
    return { count: this.#count, average: +this.#average.toFixed(2) };
  }
}
