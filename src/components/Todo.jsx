import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import { Card, CardDescription, CardHeader } from "./Card";
import EmptyState from "./EmptyState";
import TodoItem from "./TodoItem";
import { usePopover } from "../libs/PopoverContext";

const initialTodos = [
  { id: 1, text: "watch react tutorials", completed: false },
  { id: 2, text: "practice lesson learnt", completed: false },
  { id: 3, text: "try case study", completed: true },
];

const Todo = () => {
  const [todoText, setTodoText] = useState("");
  const [editingText, setEditingText] = useState("");
  const [todos, setTodos] = useState(initialTodos);
  const [editingId, setEditingId] = useState(null);

  const { showPopover } = usePopover();

  const addTodo = (e) => {
    if (e) e.preventDefault();
    const trimmed = todoText.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setTodoText("");
    showPopover("Todo item added successfully!", "success");
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));

    if (editingId === id) {
      cancelEdit();
    }

    showPopover("Todo item deleted successfully!", "danger");
  };

  const toggleComplete = (id) => {
    const targetTodo = todos.find((t) => t.id === id);
    if (!targetTodo) return;

    const nextStatus = !targetTodo.completed;

    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextStatus } : t)),
    );

    showPopover(
      `Marked task as ${nextStatus ? "completed" : "pending"}`,
      "info",
    );
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const updateTodo = (id) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;

    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text: trimmed } : item)),
    );

    cancelEdit();
    showPopover("Todo item updated successfully!", "info");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <Card className="mx-auto w-full max-w-2xl border-border bg-card text-card-foreground shadow-card">
      {/* Header */}
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              Todo List
            </h2>
            <CardDescription className="mt-0.5 text-xs text-muted-foreground">
              Keep track of your tasks and stay organized.
            </CardDescription>
          </div>

          {todos.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-semibold text-muted-foreground">
              <span className="font-mono text-primary">{completedCount}</span>/
              <span className="font-mono">{todos.length}</span> Done
            </span>
          )}
        </div>
      </CardHeader>

      {/* Add Todo Form */}
      <form
        onSubmit={addTodo}
        className="mb-5 flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <div className="flex-1">
          <Input
            type="text"
            id="todo"
            name="todo"
            placeholder="Add a new task..."
            value={todoText}
            handleChange={(e) => setTodoText(e.target.value)}
          />
        </div>

        {/* Note: Removed redundant handleClick={addTodo} to prevent double form submissions */}
        <Button value="Add" disabled={!todoText.trim()} />
      </form>

      {/* Todo List */}
      {todos.length > 0 ? (
        <ul className="space-y-2.5">
          {todos.map((todo) => {
            const isEditing = editingId === todo.id;

            return (
              <TodoItem
                key={todo.id}
                todo={todo}
                isEditing={isEditing}
                editingText={editingText}
                setEditingText={setEditingText}
                onUpdate={updateTodo}
                onCancel={cancelEdit}
                onEdit={startEditing}
                onDelete={removeTodo}
                onToggleComplete={toggleComplete}
              />
            );
          })}
        </ul>
      ) : (
        <EmptyState
          header="No todos yet"
          description="Add your first task above to get started."
        />
      )}
    </Card>
  );
};

export default Todo;
