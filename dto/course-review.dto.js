export default class CourseReview {
  #count;
  #average;

  constructor({ count, average }) {
    this.#count = count;
    this.#average = average;
  }

  get count() {
    return this.#count;
  }

  get average() {
    return this.#average;
  }

  toString() {
    const avg = new Intl.NumberFormat("en-us", {
      maximumFractionDigits: 2,
      maximumSignificantDigits: 10,
    }).format(this.#average);

    return `{"count":${this.#count}, "average":${avg}}`;
  }
}
