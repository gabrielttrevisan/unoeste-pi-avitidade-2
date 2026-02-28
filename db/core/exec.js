import db from "./index.js";

export class SqlExecutable {
  /** @type {string} */
  #sql = "";
  /** @type {Array.<any>} */
  #params = [];

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {SqlExecutable}
   */
  static from(strings, ...values) {
    const query = new SqlExecutable();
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
    const [result] = await conn.execute(this.#sql, this.#params);

    conn.release();

    return result;
  }
}

export default function exec(strings, ...values) {
  return SqlExecutable.from(strings, ...values);
}
