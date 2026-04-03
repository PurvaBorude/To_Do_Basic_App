import { useEffect, useState } from "react";
import type { Task } from "./types/task";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Filters from "./components/Filters";
import SearchBar from "./components/SearchBar";
import SortControl from "./components/SortControl";
import { fetchTasks } from "./services/api";
import { getFilteredTasks } from "./utils/helpers";

function App() {
  // 🔹 Core state
  const [tasks, setTasks] = useState<Task[]>([]);

  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");

  // 🔹 UI state
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // 🔹 API state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load from localStorage or API
  useEffect(() => {
    const stored = localStorage.getItem("tasks");

    if (stored) {
      setTasks(JSON.parse(stored));
      setLoading(false);
    } else {
      fetchTasks()
        .then(data => {
          setTasks(data);
          setLoading(false);
        })
        .catch(() => {
          setError(true);
          setLoading(false);
        });
    }
  }, []);

  //Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // CRUD functions

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(prev =>
      prev.map(t => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? {
              ...t,
              status: t.status === "completed" ? "pending" : "completed",
            }
          : t
      )
    );
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleFormSubmit = (task: Task) => {
    if (editingTask) {
      updateTask(task);
    } else {
      addTask(task);
    }

    setEditingTask(null);
    setShowForm(false);
  };

  //Derived tasks
  const visibleTasks = getFilteredTasks(tasks, filter, search, sort);

  // UI states
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong 😐</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      {/* Controls */}
      <SearchBar search={search} setSearch={setSearch} />
      <Filters filter={filter} setFilter={setFilter} />
      <SortControl sort={sort} setSort={setSort} />

      {/* Add Task */}
      <button
        onClick={() => {
          setEditingTask(null);
          setShowForm(true);
        }}
      >
        + Add Task
      </button>

      {/* Form */}
      {showForm && (
        <TaskForm
          onSubmit={handleFormSubmit}
          editingTask={editingTask}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* List */}
      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={handleEdit}
      />
    </div>
    
  );
}

export default App;