import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import { Card, CardDescription, CardHeader } from "./Card";
import EmptyState from "./EmptyState";
import ListItem from "./ListItem";
import { usePopover } from "../libs/PopoverContext";

const initialTodos = [
  { id: 1, text: "watch react tutorials" },
  { id: 2, text: "practice lesson learnt" },
  { id: 3, text: "try case study" },
];

const Todo = () => {
  const [todoText, setTodoText] = useState("");
  const [editingText, setEditingText] = useState("");
  const [todos, setTodos] = useState(initialTodos);
  const [editingId, setEditingId] = useState(null);

  // Consume the global toast context
  const { showPopover } = usePopover();

  const addTodo = () => {
    const trimmed = todoText.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      text: trimmed,
    };

    setTodos((prev) => [...prev, newTodo]);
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

  return (
    <Card>
      {/* Header */}
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Todo List</h2>
            <CardDescription className="mt-1">
              Keep track of your tasks and stay organized.
            </CardDescription>
          </div>

          {todos.length > 0 && (
            <span className="hidden shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
              {todos.length} {todos.length === 1 ? "task" : "tasks"}
            </span>
          )}
        </div>
      </CardHeader>

      {/* Add Todo */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input
            type="text"
            id="todo"
            name="todo"
            placeholder="Add a new todo..."
            value={todoText}
            handleChange={(e) => setTodoText(e.target.value)}
          />
        </div>

        <Button value="Add" handleClick={addTodo} />
      </div>

      {/* Todo List */}
      {todos.length > 0 ? (
        <ul className="space-y-3">
          {todos.map(({ id, text }) => {
            const isEditing = editingId === id;

            return (
              <ListItem key={id}>
                {isEditing ? (
                  /* Editing State */
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <Input
                        type="text"
                        id={`todo-${id}`}
                        name={`todo-${id}`}
                        placeholder="Update todo..."
                        value={editingText}
                        handleChange={(e) => setEditingText(e.target.value)}
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        value="Update"
                        handleClick={() => updateTodo(id)}
                      />
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Normal State */
                  <div className="flex items-center gap-3">
                    {/* Task Indicator */}
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                      aria-hidden="true"
                    >
                      <span className="h-2 w-2 rounded-full bg-current" />
                    </div>

                    {/* Todo Text */}
                    <span className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">
                      {text}
                    </span>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEditing(id, text)}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => removeTodo(id)}
                        className="rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive transition hover:bg-destructive hover:text-destructive-foreground"
                        aria-label={`Delete ${text}`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </ListItem>
            );
          })}
        </ul>
      ) : (
        /* Empty State */
        <EmptyState
          header="No todos yet"
          description="Add your first task above to get started."
        />
      )}
    </Card>
  );
};

export default Todo;
