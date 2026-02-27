import mysql from "mysql2/promise";

/**
 * @typedef {Object} DatabaseConnInfo
 * @prop {string} host
 * @prop {number} [port]
 * @prop {string} database
 * @prop {string} user
 * @prop {string} pass
 */

export default class Database {
  /** @type {import("mysql2/promise").Connection} */
  #pool;
  /** @type {import("mysql2/promise").ConnectionOptions} */
  #info;

  /**
   * @param {DatabaseConnInfo} param0
   */
  constructor({ database, host, pass, user, port = 3036 }) {
    this.#pool = null;
    this.#info = {
      host,
      port,
      user,
      password: pass,
      database,
    };
  }

  async #connect() {
    this.#pool = await mysql.createConnection(this.#info);
  }

  async #disconnect() {
    await this.#pool.end();
  }

  /**
   *
   * @param {import("./Query").default} query
   */
  async query(query) {
    await this.#connect();

    this.#pool.query(query.rawString, query.params);

    await this.#disconnect();
  }
}
