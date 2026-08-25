import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import { Card, CardDescription, CardHeader } from "./Card";
import EmptyState from "./EmptyState";
import TodoItem from "./TodoItem";
import { usePopover } from "../libs/PopoverContext";
import { CheckSquare, Plus, ListTodo } from "lucide-react";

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
    <Card className="mx-auto w-full max-w-2xl border-border bg-card/90 backdrop-blur-xl text-card-foreground shadow-2xl rounded-3xl p-6 sm:p-8">
      {/* Header */}
      <CardHeader className="p-0 pb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
                Management
              </span>
            </div>
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground italic sm:text-2xl flex items-center gap-2">
              <ListTodo className="h-6 w-6 text-primary" />
              Todo List.
            </h2>
            <CardDescription className="mt-1 text-xs uppercase tracking-wider opacity-80">
              Keep track of your tasks and stay organized.
            </CardDescription>
          </div>

          {todos.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-card/60 backdrop-blur-md px-4 py-2 text-xs font-black uppercase tracking-widest text-muted-foreground shadow-lg">
              <CheckSquare className="h-4 w-4 text-primary" />
              <span>
                <strong className="text-primary font-mono">
                  {completedCount}
                </strong>
                /<strong className="font-mono">{todos.length}</strong> Done
              </span>
            </span>
          )}
        </div>
      </CardHeader>

      {/* Add Todo Form */}
      <form
        onSubmit={addTodo}
        className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center"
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

        <Button value="Add Task" disabled={!todoText.trim()} />
      </form>

      {/* Todo List */}
      {todos.length > 0 ? (
        <ul className="space-y-3 max-h-105 overflow-y-auto pr-1">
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
        <div className="py-12 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md">
          <EmptyState
            header="No todos yet"
            description="Add your first task above to get started."
          />
        </div>
      )}
    </Card>
  );
};

export default Todo;
