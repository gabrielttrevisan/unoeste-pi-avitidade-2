import query from "./db/Query.js";

query`SELECT * FROM courses`.run().then(console.log).catch(console.error);
