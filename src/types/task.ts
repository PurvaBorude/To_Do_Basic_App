export type Status = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  createdAt: string;
}