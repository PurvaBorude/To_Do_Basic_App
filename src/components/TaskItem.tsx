import { useState } from "react";
import type { Task } from "../types/task";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

function TaskItem({ task, onToggle, onDelete, onEdit }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span onClick={() => setExpanded(prev => !prev)}>
          {task.title}
        </span>

        <input
          type="checkbox"
          checked={task.status === "completed"}
          onChange={() => onToggle(task.id)}
        />
      </div>

      {expanded && (
        <div>
          <p>{task.description || "No description"}</p>

          <button onClick={() => onEdit(task)}>Edit</button>
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;