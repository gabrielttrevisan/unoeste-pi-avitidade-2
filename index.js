import LevelDAO from "./db/Level.db.js";
import query from "./db/query.js";

query`SELECT * FROM courses`.run().then(console.log).catch(console.error);

new LevelDAO().get().then(console.log).catch(console.error);
