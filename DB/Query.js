import db from "./index.js";

export class Query {
  /** @type {string} */
  #sql = "";
  /** @type {Array.<any>} */
  #params = [];

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {Query}
   */
  static from(strings, ...values) {
    const query = new Query();
    const validValues = values;
    let raw = "";

    query.#params = validValues;

    strings.forEach((str, i) => {
      if (validValues[i] !== undefined) {
        raw += str + "?";
      } else {
        raw += str;
      }
    });

    query.#sql = raw;

    return query;
  }

  /**
   * @returns {import("mysql2/promise").QueryResult}
   */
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
