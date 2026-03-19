export class SqlFragment {
  /** @type {string} */
  #sql = "";
  /** @type {Array.<any>} */
  #params = [];

  /**
   * @param {string} sql
   * @param {Array.<any>} params
   */
  constructor(sql, params) {
    this.#sql = sql;
    this.#params = params;
  }

  /**
   * @param {Array.<string>} raw
   * @param  {...any} values
   * @returns {SqlExecutable}
   */
  static from(strings, ...values) {
    const query = new SqlFragment();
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

  get sql() {
    return this.#sql;
  }

  get params() {
    return this.#params;
  }
}
