export default class Query {
  #raw = "";
  #values = [];

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {Query}
   */
  static from(strings, ...values) {
    const query = new Query();
    const validValues = values.filter(Query.#isValid);
    let raw = "";

    query.#values = validValues;

    strings.forEach((str) => {
      if (str === "") {
        raw += "?";
      } else {
        raw += str;
      }
    });

    query.#raw = raw;

    return query;
  }

  /**
   * @param {string} value
   * @returns {boolean}
   */
  static #isValid(value) {
    return Boolean(value);
  }

  get rawString() {
    return this.#raw;
  }

  get params() {
    return structuredClone(this.#values);
  }
}

//const q = Query.from`SELECT * FROM courses WHERE vacancies > ${0}`;
