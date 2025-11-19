import { Hono } from "hono";
import {z} from "zod";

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
  return c.json({ "todos": fakeTodos });
})

.post("/", async (c) => {
    const data = await c.req.json();
    const parsedData = todoSchema.parse(data);
    if(!parsedData){
        return c.json({ error: "Invalid data" }, 400);
    }
    fakeTodos.push({ id: fakeTodos.length + 1, title: parsedData.title, completed: parsedData.completed });
  return c.json({ message: "Create a new todo" });
})