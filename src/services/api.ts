import type { Task } from "../types/task";

export const fetchTasks = async (): Promise<Task[]> => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");

  if (!res.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const data = await res.json();

  return data.slice(0, 10).map((todo: any) => ({
    id: String(todo.id),
    title: todo.title,
    description: "",
    status: todo.completed ? "completed" : "pending",
    createdAt: new Date().toISOString(),
  }));
};