import db from "./index.js";

export class Query {
  #sql = "";
  #params = [];

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {Query}
   */
  static from(strings, ...values) {
    const query = new Query();
    const validValues = values.filter(Query.#isValid);
    let raw = "";

    query.#params = validValues;

    strings.forEach((str) => {
      if (str === "") {
        raw += "?";
      } else {
        raw += str;
      }
    });

    query.#sql = raw;

    return query;
  }

  /**
   * @param {string} value
   * @returns {boolean}
   */
  static #isValid(value) {
    return Boolean(value);
  }

  async run() {
    const conn = await db.connect();
    const [result] = await conn.query(this.#sql, this.#params);

    conn.release();

    return result;
  }
}

export default function query(strings, ...values) {
  return Query.from(strings, ...values);
}
