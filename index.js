import express from "express";
import handleCourseGetRoute from "./routes/course.get.route.js";

const PORT = 3004;

const app = express();

app.get(handleCourseGetRoute.PATH, handleCourseGetRoute);

app.listen(PORT, () => {
  console.log(`🔥 Listening on PORT ${PORT}...`);
});
