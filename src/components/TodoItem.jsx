import React from "react";
import Button from "./Button";
import Input from "./Input";

const TodoItem = ({
  todo = {},
  isEditing = false,
  editingText = "",
  setEditingText,
  onUpdate,
  updateTodo = onUpdate,
  onCancel,
  cancelEdit = onCancel,
  onEdit,
  startEditing = onEdit,
  onDelete,
  removeTodo = onDelete,
  onToggleComplete,
}) => {
  if (!todo || !todo.id) return null;

  const id = todo.id;
  const text = todo.text || "";
  const completed = todo.completed || false;

  return (
    <li
      className={`rounded-xl border transition-all duration-200 ${
        completed
          ? "border-border/50 bg-muted/20 opacity-75"
          : "border-border bg-muted/40 hover:bg-muted/70"
      } p-3 sm:p-3.5`}
    >
      {isEditing ? (
        <>
          {/* Editing State */}
          <div className="flex w-full flex-col gap-3">
            {/* Input Field (Full Width) */}
            <div className="w-full">
              <Input
                type="text"
                id={`todo-${id}`}
                name={`todo-${id}`}
                placeholder="Update todo..."
                value={editingText}
                handleChange={(e) =>
                  setEditingText && setEditingText(e.target.value)
                }
              />
            </div>

            {/* Action Buttons Block (Stacked on new line) */}
            <div className="flex items-center justify-end gap-2 border-t border-border/40 pt-2.5">
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-all hover:bg-accent hover:text-foreground active:scale-95"
              >
                Cancel
              </button>

              <Button
                value="Update"
                handleClick={() => updateTodo && updateTodo(id)}
              />
            </div>
          </div>
        </>
      ) : (
        /* Normal State */
        <div className="flex flex-col gap-2.5">
          <div className="flex items-start gap-3">
            {onToggleComplete ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete(id);
                }}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all active:scale-95 ${
                  completed
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:border-primary/50"
                }`}
                aria-label={
                  completed ? "Mark task as pending" : "Mark task as completed"
                }
              >
                {completed && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ) : (
              <div
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-current" />
              </div>
            )}

            <span
              className={`flex-1 text-sm font-medium leading-relaxed break-words transition-all ${
                completed
                  ? "text-muted-foreground line-through"
                  : "text-foreground"
              }`}
            >
              {text}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2 border-t border-border/40 pt-2">
            {!completed && (
              <button
                type="button"
                onClick={() => startEditing && startEditing(id, text)}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-all hover:bg-accent active:scale-95"
              >
                Edit
              </button>
            )}

            <button
              type="button"
              onClick={() => removeTodo && removeTodo(id)}
              className="rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive transition-all hover:bg-destructive hover:text-destructive-foreground active:scale-95"
              aria-label={`Delete ${text}`}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;
