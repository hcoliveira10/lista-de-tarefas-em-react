"use client";

import { useState } from "react";

function Tarefa({ todo, toggleComplete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />
      <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
        {todo.text}
      </span>
    </li>
  );
}

function ListaDeTarefas({ todos, filter, toggleComplete }) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Concluídas") return todo.completed;
    if (filter === "Pendentes") return !todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    return <p style={{ textAlign: "center", color: "#94a3b8" }}>Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <Tarefa key={todo.id} todo={todo} toggleComplete={toggleComplete} />
      ))}
    </ul>
  );
}

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("Todas");

  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      <form onSubmit={addTodo} className="input-container">
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-btn">
          Adicionar
        </button>
      </form>

      <div className="filter-container">
        {["Todas", "Pendentes", "Concluídas"].map((status) => (
          <button
            key={status}
            className={`filter-btn ${filter === status ? "active" : ""}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <ListaDeTarefas todos={todos} filter={filter} toggleComplete={toggleComplete} />
    </div>
  );
}