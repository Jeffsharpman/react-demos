import React from "react";
import Button from "./Button";
import Input from "./Input";
import { Check, Trash2, Edit3, X, Sparkles } from "lucide-react";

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
      className={`rounded-2xl border transition-all duration-300 ${
        completed
          ? "border-border/40 bg-card/40 opacity-70"
          : "border-border/80 bg-card/80 backdrop-blur-xl hover:border-primary/50 hover:shadow-[0_0_20px_-5px_var(--color-primary)]"
      } p-4 sm:p-5`}
    >
      {isEditing ? (
        <>
          {/* Editing State */}
          <div className="flex w-full flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                <Sparkles className="h-3 w-3" />
                Editing Task
              </span>
            </div>

            {/* Input Field */}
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

            {/* Action Buttons Block */}
            <div className="flex items-center justify-end gap-2.5 border-t border-border/40 pt-3">
              <button
                type="button"
                onClick={cancelEdit}
                className="flex items-center gap-1.5 rounded-xl border border-border bg-card/60 px-4 py-2 text-xs font-black uppercase tracking-wider text-muted-foreground backdrop-blur-md transition-all hover:bg-muted hover:text-foreground active:scale-95 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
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
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-3.5">
            {onToggleComplete ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete(id);
                }}
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-95 cursor-pointer shadow-md ${
                  completed
                    ? "border-primary bg-primary text-primary-foreground shadow-primary/30"
                    : "border-border bg-card/60 text-transparent hover:border-primary/60 hover:bg-muted"
                }`}
                aria-label={
                  completed ? "Mark task as pending" : "Mark task as completed"
                }
              >
                <Check
                  className={`h-3.5 w-3.5 stroke-3 ${completed ? "opacity-100" : "opacity-0"}`}
                />
              </button>
            ) : (
              <div
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-current shadow-[0_0_8px_var(--color-primary)]" />
              </div>
            )}

            <span
              className={`flex-1 text-xs font-black uppercase tracking-wide leading-relaxed wrap-break-word transition-all italic sm:text-sm ${
                completed
                  ? "text-muted-foreground line-through opacity-75"
                  : "text-foreground"
              }`}
            >
              {text}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 border-t border-border/40 pt-3">
            {!completed && (
              <button
                type="button"
                onClick={() => startEditing && startEditing(id, text)}
                className="flex items-center gap-1.5 rounded-xl border border-border bg-card/60 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-foreground backdrop-blur-md transition-all hover:bg-muted hover:border-primary/40 active:scale-95 cursor-pointer shadow-sm"
              >
                <Edit3 className="h-3.5 w-3.5 text-primary" />
                Edit
              </button>
            )}

            <button
              type="button"
              onClick={() => removeTodo && removeTodo(id)}
              className="flex items-center gap-1.5 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-destructive backdrop-blur-md transition-all hover:bg-destructive hover:text-destructive-foreground hover:shadow-[0_0_15px_-3px_var(--color-destructive)] active:scale-95 cursor-pointer shadow-sm"
              aria-label={`Delete ${text}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;
