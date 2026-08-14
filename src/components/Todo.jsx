import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";

const todosArray = [
  "watch react tutorials",
  "practice lesson learnt",
  "try case study dhdhh",
];

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [editingTodo, setEditingTodo] = useState("");
  const [todos, setTodos] = useState(todosArray);
  const [isUpdating, setIsUpdating] = useState(true);
  const [editIndex, setEditIndex] = useState(null);

  const handleTodo = (e) => {
    setTodo(e.target.value);
  };

  const addTodo = () => {
    if (todo !== "") {
      setTodos([...todos, todo]);
    }
    setTodo("");
  };
  const removeTodo = (todo) => {
    const newTodos = todos.filter((t, index) => index !== todos.indexOf(todo));
    setTodos(newTodos);
  };

  const editTodo = (index, todo) => {
    setEditIndex(index);
    setEditingTodo(todo);
    setIsUpdating(true);
  };
  const handleEditingTodo = (e) => {
    setEditingTodo(e.target.value);
  };
  const updateTodo = () => {
    const updateTodo = [...todos];
    updateTodo[editIndex] = editingTodo;

    setTodos(updateTodo);
    setIsUpdating(false);
    setEditIndex(null);
    setEditingTodo("");
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-card sm:p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Todo List</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Keep track of your tasks and stay organized.
          </p>
        </div>

        {/* Add Todo */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <Input
            type="text"
            id="todo"
            name="todo"
            placeholder="Add a new todo..."
            value={todo}
            handleChange={handleTodo}
          />

          <Button value="Add Todo" handleClick={addTodo} />
        </div>

        {/* Todo List */}
        {todos.length > 0 ? (
          <ul className="space-y-3">
            {todos.map((todo, index) => {
              const isEditing = isUpdating && editIndex === index;

              return (
                <li
                  key={index}
                  className="rounded-xl border border-border bg-muted/40 p-3 transition-colors hover:bg-muted/70"
                >
                  {isEditing ? (
                    /* Editing State */
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <Input
                        type="text"
                        id={`todo-${index}`}
                        name={`todo-${index}`}
                        placeholder="Update todo..."
                        value={editingTodo}
                        handleChange={handleEditingTodo}
                      />

                      <Button value="Update" handleClick={updateTodo} />
                    </div>
                  ) : (
                    /* Normal State */
                    <div className="flex items-center gap-3">
                      {/* Todo Text */}
                      <span className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">
                        {todo}
                      </span>

                      {/* Actions */}
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => editTodo(index, todo)}
                          className="rounded-lg bg-destructive/10 px-3 py-1.5 text-xs 
                          hover:text-destructive-foreground font-medium text-destructive transition hover:bg-destructive/80"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => removeTodo(todo)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-sm font-bold text-destructive transition hover:bg-destructive hover:text-destructive-foreground"
                          aria-label={`Delete ${todo}`}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          /* Empty State */
          <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              ✓
            </div>

            <h2 className="text-sm font-semibold text-foreground">
              No todos yet
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Add your first task above to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo;
