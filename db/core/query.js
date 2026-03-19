import { SqlFragment } from "./frag.js";
import db from "./index.js";

export class SqlQuery extends SqlFragment {
  /**
   * @param {string|SqlFragment} sql
   * @param {Array.<any>} params
   */
  constructor(sql, params) {
    if (sql instanceof SqlFragment) super(sql.sql, structuredClone(sql.params));
    else super(sql, params);
  }

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {SqlExecutable}
   */
  static from(strings, ...values) {
    return new SqlQuery(SqlFragment.from(strings, ...values));
  }

  /**
   * @returns {Promise<import("mysql2/promise").QueryResult>}
   */
  async run() {
    const conn = await db.connect();
    const [result] = await conn.query(this.sql, this.params);

    conn.release();

    return result;
  }
}

export default function query(strings, ...values) {
  return SqlQuery.from(strings, ...values);
}
