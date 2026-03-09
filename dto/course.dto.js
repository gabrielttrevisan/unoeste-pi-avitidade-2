import Level from "./level.dto.js";
import CourseReview from "./course-review.dto.js";

export default class Course {
  /** @type {number} */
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
  /** @type {string} */
  #slug;
  /** @type {string} */
  #title;

  /** @type {Level} */
  #level;
  /** @type {CourseReview|null} */
  #review;

  constructor({
    id,
    author,
    priceWithDiscount,
    price,
    startAt,
    duration,
    isHighlight,
    hightlight,
    spotsAvailable,
    description,
    level,
    review,
    slug,
    title,
  }) {
    if (!(level instanceof Level))
      throw new TypeError("'level' must be of type Level");

    if (!slug) throw new Error("A course can not have an empty slug");

    this.#author = author;
    this.#description = description;
    this.#duration = duration;
    this.#isHighlight = isHighlight === 1 || hightlight === 1;
    this.#id = id;
    this.#level = level;
    this.#price = parseFloat(price);
    this.#priceWithDiscount = parseFloat(priceWithDiscount);
    this.#review = review ? review : null;
    this.#spotsAvailable = spotsAvailable;
    this.#startAt = startAt instanceof Date ? startAt : new Date(startAt);
    this.#slug = slug;
    this.#title = title;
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

  get slug() {
    return this.#slug;
  }

  get title() {
    return this.#title;
  }

  equals(level) {
    return level instanceof Course && this.#id === level.#id;
  }

  serialize() {
    return {
      id: this.#id,
      author: this.#author,
      description: this.description,
      isHighlight: this.isHighlight,
      spotsAvailable: this.spotsAvailable,
      duration: this.duration,
      startAt: this.startAt.toISOString(),
      priceWithDiscount: this.#priceWithDiscount,
      price: this.#price,
      review: this.#review ? this.#review.serialize() : null,
      level: this.#level.serialize(),
      title: this.#title,
      slug: this.#slug,
    };
  }

  withId(id) {
    return new Course({
      id,
      author: this.#author,
      description: this.#description,
      duration: this.#duration,
      isHighlight: this.#isHighlight,
      level: new Level({
        id: this.#level.id,
        description: this.#level.description,
        name: this.#level.name,
      }),
      price: this.#price,
      priceWithDiscount: this.#priceWithDiscount,
      review: this.#review
        ? new CourseReview({
            average: this.#review.average,
            count: this.#review.count,
          })
        : null,
      slug: this.#slug,
      spotsAvailable: this.#spotsAvailable,
      startAt: this.#startAt,
      title: this.#title,
    });
  }
}
