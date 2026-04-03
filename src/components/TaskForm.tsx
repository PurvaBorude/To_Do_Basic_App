import { useEffect, useState } from "react";
import type { Task } from "../types/task";

interface Props {
  onSubmit: (task: Task) => void;
  editingTask: Task | null;
  onClose: () => void;
}

function TaskForm({ onSubmit, editingTask, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask: Task = {
      id: editingTask ? editingTask.id : Date.now().toString(),
      title,
      description,
      status: editingTask ? editingTask.status : "pending",
      createdAt: editingTask
        ? editingTask.createdAt
        : new Date().toISOString(),
    };

    onSubmit(newTask);

    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px 0",
      }}
    >
      <h3>{editingTask ? "Edit Task" : "Add Task"}</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <br />

      <button type="submit">
        {editingTask ? "Update" : "Add"}
      </button>

      <button type="button" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}

export default TaskForm;