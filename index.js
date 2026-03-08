import express from "express";
import handleCourseGetRoute from "./routes/course.get.route.js";
import handleCoursePostRoute from "./routes/course.post.route.js";
import handleCoursePutRoute from "./routes/course.put.route.js";
import handleCourseDeleteRoute from "./routes/course.delete.route.js";

const PORT = 3004;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get(handleCourseGetRoute.PATH, handleCourseGetRoute);
app.post(handleCoursePostRoute.PATH, handleCoursePostRoute);
app.put(handleCoursePutRoute.PATH, handleCoursePutRoute);
app.delete(handleCourseDeleteRoute.PATH, handleCourseDeleteRoute);

app.listen(PORT, () => {
  console.log(`🔥 Listening on PORT ${PORT}...`);
});
