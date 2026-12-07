import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [showEmptyInputError, setShowEmptyInputError] = useState(false);

  function addTask() {
    if (input.trim() === "") {
      setShowEmptyInputError(true);
      return;
    }

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput("");
    setShowEmptyInputError(false);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id));
  }

  const filteredTasks = tasks.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>My To-Do List</h1>
      {showEmptyInputError && (
        <p className="input-error" role="alert">
          Введите задачу
        </p>
      )}

      <div className="input-group">
        <input
          type="text"
          placeholder="Введите задачу"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setShowEmptyInputError(false);
          }}
        />

        <button onClick={addTask}>Добавить</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>Все</button>
        <button onClick={() => setFilter("active")}>Активные</button>
        <button onClick={() => setFilter("completed")}>
          Выполненные
        </button>
      </div>

      <ul>
        {filteredTasks.map((item) => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleTask(item.id)}
              />

              <span className={item.completed ? "done" : ""}>
                {item.text}
              </span>
            </label>

            <button onClick={() => deleteTask(item.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;