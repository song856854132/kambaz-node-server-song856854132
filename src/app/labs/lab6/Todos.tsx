"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<client.Lab6Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTodo, setSelectedTodo] = useState<client.Lab6Todo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadAll = async () => {
    setError(null);
    try {
      setTodos(await client.findAllTodos());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load todos");
    }
  };

  const loadCompleted = async () => {
    setError(null);
    try {
      setTodos(await client.findCompletedTodos());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to filter todos");
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    setError(null);
    try {
      const created = await client.createTodo({
        title: title.trim(),
        description: description.trim(),
        completed: false,
      });
      setTodos((prev) => [...prev, created]);
      setTitle("");
      setDescription("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create todo");
    }
  };

  const toggleCompleted = async (todo: client.Lab6Todo) => {
    setError(null);
    try {
      const updated = await client.updateTodo(todo._id, {
        ...todo,
        completed: !todo.completed,
      });
      setTodos((prev) => prev.map((t) => (t._id === todo._id ? updated : t)));
      if (selectedTodo?._id === todo._id) setSelectedTodo(updated);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update todo");
    }
  };

  const inspectTodo = async (id: string) => {
    setError(null);
    try {
      setSelectedTodo(await client.findTodoById(id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch todo by id");
    }
  };

  const removeTodo = async (id: string) => {
    setError(null);
    try {
      await client.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
      if (selectedTodo?._id === id) setSelectedTodo(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete todo");
    }
  };

  return (
    <section id="wd-lab6-todos" className="my-4 space-y-3">
      <h3 className="text-lg font-semibold">Todos (Mongoose CRUD)</h3>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-lab6-todos-all"
          onClick={loadAll}
          className="rounded border border-neutral-300 bg-white px-3 py-1 text-sm hover:bg-neutral-50"
        >
          Find All
        </button>
        <button
          type="button"
          id="wd-lab6-todos-completed"
          onClick={loadCompleted}
          className="rounded border border-neutral-300 bg-white px-3 py-1 text-sm hover:bg-neutral-50"
        >
          Find Completed
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="wd-lab6-todo-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo title"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        />
        <input
          id="wd-lab6-todo-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        />
        <button
          type="button"
          id="wd-lab6-create-todo"
          onClick={addTodo}
          className="rounded bg-green-600 px-3 py-1 text-sm font-medium text-white hover:bg-green-700"
        >
          Create Todo
        </button>
      </div>
      {error && (
        <div className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</div>
      )}
      <ul className="divide-y divide-neutral-200 rounded border border-neutral-200">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex flex-wrap items-center justify-between gap-2 p-2 text-sm"
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(todo.completed)}
                onChange={() => toggleCompleted(todo)}
              />
              <span className={todo.completed ? "line-through text-neutral-500" : "font-medium"}>
                {todo.title}
              </span>
              {todo.description && (
                <span className="text-xs text-neutral-500">— {todo.description}</span>
              )}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => inspectTodo(todo._id)}
                className="rounded bg-neutral-100 px-2 py-0.5 text-xs hover:bg-neutral-200"
              >
                Inspect
              </button>
              <button
                type="button"
                onClick={() => removeTodo(todo._id)}
                className="rounded bg-red-600 px-2 py-0.5 text-xs text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {todos.length === 0 && (
          <li className="p-3 text-sm text-neutral-500">No todos found.</li>
        )}
      </ul>
      {selectedTodo && (
        <pre className="overflow-x-auto rounded border border-neutral-200 bg-neutral-50 p-3 text-xs">
          {JSON.stringify(selectedTodo, null, 2)}
        </pre>
      )}
    </section>
  );
}
