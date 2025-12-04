"use client";
import { useState } from "react";
import { text } from "stream/consumers";

export default function Home() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  function addTask() {
    if (!task.trim()) return;
    setList([...list, {text: task, done: false }]);
    setTask("");
  }

  function toggleDone(index) {
    const updated = [...list];
    updated[index].done = !updated[index].done;
    setList(updated);
  }

  function deleteTask(index) {
    setList(list.filter((_, i) => i !== index));
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>To-Do App (Next.js)</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
          style={{ padding: "8px", width: "200px" }}
        />
        <button onClick={addTask} style={{ padding: "8px 15px" }}>
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {list.map((item, index) => (
          <li
            key={index}
            style={{
              marginTop: "10px",
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              textDecoration: item.done ? "line-through" : "none",
              color: item.done ? "gray" : "black",
            }}
          >
            <span onClick={() => toggleDone(index)}>{item.text}</span>
            <button onClick={() => deleteTask(index)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


