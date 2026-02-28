import db from "./index.js";

export class SqlQuery {
  /** @type {string} */
  #sql = "";
  /** @type {Array.<any>} */
  #params = [];

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {SqlQuery}
   */
  static from(strings, ...values) {
    const query = new SqlQuery();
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
   * @returns {Promise<import("mysql2/promise").QueryResult>}
   */
  async run() {
    const conn = await db.connect();
    const [result] = await conn.query(this.#sql, this.#params);

    conn.release();

    return result;
  }
}

export default function query(strings, ...values) {
  return SqlQuery.from(strings, ...values);
}
