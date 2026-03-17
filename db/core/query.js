import { SqlFragment } from "./frag.js";
import db from "./index.js";

export class SqlQuery extends SqlFragment {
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
