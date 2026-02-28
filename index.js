import exec from "./db/core/exec.js";
import query from "./db/core/query.js";

const e = exec`INSERT INTO course_review (stars, course_id) VALUES (${4}, ${1})`;

e.run()
  .then((q) => {
    console.log(q.insertId);
  })
  .catch(console.error);

query`SELECT * FROM course_review`.run().then(console.log).catch(console.error);
