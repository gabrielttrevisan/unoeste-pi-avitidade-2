import Level from "./level.dto.js";
import CourseReview from "./course-review.dto.js";

export default class Course {
  /** @type {BigInt} */
  #id;
  /** @type {string} */
  #author;
  /** @type {number} */
  #priceWithDiscount;
  /** @type {number} */
  #price;
  /** @type {Date} */
  #startAt;
  /** @type {string} */
  #duration;
  /** @type {boolean} */
  #isHighlight;
  /** @type {number} */
  #spotsAvailable;
  /** @type {string} */
  #description;

  /** @type {Level} */
  #level;
  #review;

  constructor({
    id,
    author,
    priceWithDiscount,
    price,
    startAt,
    duration,
    isHighlight,
    spotsAvailable,
    description,
    level,
    review,
  }) {
    if (!(level instanceof Level))
      throw new TypeError("'level' must be of type Level");

    if (!(review instanceof CourseReview))
      throw new TypeError("'review' must be of type CourseReview");

    this.#author = author;
    this.#description = description;
    this.#duration = duration / 24;
    this.#isHighlight = isHighlight === 1;
    this.#id = BigInt(id);
    this.#level = level;
    this.#price = price;
    this.#priceWithDiscount = priceWithDiscount;
    this.#review = review;
    this.#spotsAvailable = spotsAvailable;
    this.#startAt = startAt instanceof Date ? startAt : new Date(startAt);
  }

  get id() {
    return this.#id;
  }

  get author() {
    return this.#author;
  }

  get price() {
    return this.#price;
  }

  get priceWithDiscount() {
    return this.#priceWithDiscount;
  }

  get startAt() {
    return this.#startAt;
  }

  get duration() {
    return this.#duration;
  }

  get isHighlight() {
    return this.#isHighlight;
  }

  get spotsAvailable() {
    return this.#spotsAvailable;
  }

  get description() {
    return this.#description;
  }

  get level() {
    return this.#level;
  }

  get review() {
    return this.#review;
  }

  equals(level) {
    return level instanceof Course && this.#id === level.#id;
  }

  toString() {
    return `{
      "id": ${this.#id},
      "author": "${this.#author},
      "description": "${this.description}",
      "isHighlight": ${this.isHighlight},
      "spotsAvailable": ${this.spotsAvailable},
      "duration": "${this.duration}",
      "startAt": "${this.startAt.toISOString()}",
      "priceWithDiscount": ${this.#priceWithDiscount},
      "price": ${this.#price},
      "review": ${this.#review.toString()},
      "level": ${this.#level.toString()},
    }`;
  }
}
