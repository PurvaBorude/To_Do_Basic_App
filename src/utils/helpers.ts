import type { Task } from "../types/task";

export const getFilteredTasks = (
  tasks: Task[],
  filter: "all" | "pending" | "completed",
  search: string,
  sort: "newest" | "oldest"
): Task[] => {
  let result = [...tasks];

  // Filter
  if (filter !== "all") {
    result = result.filter(t => t.status === filter);
  }

  // Search (case-insensitive)
  if (search.trim()) {
    result = result.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Sort
  result.sort((a, b) => {
    const timeA = new Date(a.createdAt).getTime();
    const timeB = new Date(b.createdAt).getTime();

    return sort === "newest" ? timeB - timeA : timeA - timeB;
  });

  return result;
};