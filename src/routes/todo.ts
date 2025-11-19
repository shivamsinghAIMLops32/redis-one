import { Hono } from "hono";
import { z } from "zod";
import redisClient from "../lib/redis-client";

const todoSchema = z.object({
  title: z.string(),
  completed: z.boolean().default(false),
});

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const fakeTodos: Todo[] = [
  { id: 1, title: "Buy groceries", completed: false },
  { id: 2, title: "Walk the dog", completed: true },
  { id: 3, title: "Read a book", completed: false },
];
export const todoRouter = new Hono()

  .get("/", async (c) => {
    try {
      let reqTime = 0;
      const reqTimeFromRedis = await redisClient.get("reqTime");
      if (reqTimeFromRedis) {
        return c.json({ todos: fakeTodos, reqTime: Number(reqTimeFromRedis) });
      }

      for (let i = 0; i < 10000000000; i++) {
        reqTime += i;
      }
      await redisClient.set("reqTime", reqTime.toString(),{
        EX:100
      });
      return c.json({ todos: fakeTodos, reqTime });
    } catch (err) {
      return c.json({ error: "Internal Server Error" }, 500);
    }
  })

  .post("/", async (c) => {
    const data = await c.req.json();
    const parsedData = todoSchema.parse(data);
    if (!parsedData) {
      return c.json({ error: "Invalid data" }, 400);
    }
    fakeTodos.push({
      id: fakeTodos.length + 1,
      title: parsedData.title,
      completed: parsedData.completed,
    });
    return c.json({ message: "Create a new todo" });
  });
