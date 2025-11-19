import { Hono } from "hono";
import { logger } from "hono/logger";
import { todoRouter } from "./routes/todo";

const app = new Hono();
app.use("*",logger());

app.get("/test", (c) => {
  return c.json({ message: "Test route is working!" });
});

app.route("/api/v1/todos", todoRouter);


export default app;