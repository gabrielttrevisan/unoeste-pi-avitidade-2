import { SqlFragment } from "./frag.js";
import db from "./index.js";

export class SqlExecutable extends SqlFragment {
  /**
   * @returns {Promise<import("mysql2/promise").QueryResult>}
   */
  async run() {
    const conn = await db.connect();
    const [result] = await conn.execute(this.sql, this.params);

    conn.release();

    return result;
  }
}

export default function exec(strings, ...values) {
  return SqlExecutable.from(strings, ...values);
}
