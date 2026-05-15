"use client";

import { useState } from "react";

export default function TodoPage() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!task) return;

    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      
      <h1 className="text-3xl font-bold mb-5">
        Todo Page
      </h1>

      <div className="flex gap-3">
        
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border p-2 w-full"
        />

        <button
          onClick={addTodo}
          className="bg-black text-white px-4"
        >
          Add
        </button>

      </div>

      <div className="mt-5">
        {todos.map((todo, index) => (
          <p
            key={index}
            className="bg-gray-200 p-2 mt-2"
          >
            {todo}
          </p>
        ))}
      </div>

    </div>
  );
}