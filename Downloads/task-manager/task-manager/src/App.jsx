import { useEffect, useState } from "react";

const STORAGE_KEY = "task-manager-tasks";

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Save tasks whenever they change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      /* storage may be unavailable; app still works in memory */
    }
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTasks([{ id: Date.now(), title, done: false }, ...tasks]);
    setText("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.title);
  };

  const saveEdit = (id) => {
    const title = editText.trim();
    if (title) {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)));
    }
    setEditingId(null);
  };

  const clearCompleted = () => setTasks(tasks.filter((t) => !t.done));

  const visible = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>Task Manager</h1>

      <form className="add-form" onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">No tasks here yet.</p>
      ) : (
        <ul className="list">
          {visible.map((task) => (
            <li key={task.id} className={task.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                aria-label={`Mark "${task.title}" complete`}
              />

              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(task.id);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                />
              ) : (
                <span className="title">{task.title}</span>
              )}

              <div className="actions">
                {editingId === task.id ? (
                  <button onClick={() => saveEdit(task.id)}>Save</button>
                ) : (
                  <button onClick={() => startEdit(task)}>Edit</button>
                )}
                <button className="danger" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <footer>
        <span>
          {remaining} {remaining === 1 ? "task" : "tasks"} left
        </span>
        <button className="link" onClick={clearCompleted}>
          Clear completed
        </button>
      </footer>
    </main>
  );
}
