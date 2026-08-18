import React from "react";
import Input from "./Input";
import Button from "./Button";

const ShoppingListItem = ({
  item = {},
  isEditing,
  editInputName,
  setEditInputName,
  editInputQuantity,
  setEditInputQuantity,
  onUpdate,
  onCancel,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  if (!item || !item.id) return null;

  const { id, name = "", quantity = 1, date, completed = false } = item;

  return (
    <li
      className={`rounded-xl border transition-all duration-200 ${
        completed
          ? "border-border/50 bg-muted/20 opacity-75"
          : "border-border bg-muted/40 hover:bg-muted/70"
      } p-3 sm:p-4`}
    >
      {isEditing ? (
        <div className="space-y-3">
          {/* Mobile-first stacked inputs -> side-by-side on sm screens */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label
                htmlFor={`edit-name-${id}`}
                className="mb-1 block text-xs font-medium text-muted-foreground"
              >
                Product
              </label>
              <Input
                type="text"
                id={`edit-name-${id}`}
                name={`edit-name-${id}`}
                value={editInputName}
                handleChange={(e) => setEditInputName(e.target.value)}
                placeholder="Update product..."
              />
            </div>

            <div className="w-full sm:w-28">
              <label
                htmlFor={`edit-quantity-${id}`}
                className="mb-1 block text-xs font-medium text-muted-foreground"
              >
                Quantity
              </label>
              <Input
                type="number"
                id={`edit-quantity-${id}`}
                name={`edit-quantity-${id}`}
                min="1"
                value={editInputQuantity}
                handleChange={(e) => setEditInputQuantity(e.target.value)}
                placeholder="Qty"
              />
            </div>
          </div>

          {/* Full-width buttons on small viewports for touch ergonomics */}
          <div className="flex items-center gap-2 pt-1 sm:justify-start">
            <div className="flex-1 sm:flex-none">
              <Button value="Update" handleClick={() => onUpdate(id)} />
            </div>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-lg border border-border px-4 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:flex-none sm:py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Main info row: Checkbox, Avatar, Title/Details */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            {onToggleComplete && (
              <button
                type="button"
                onClick={() => onToggleComplete(id)}
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-all duration-200 active:scale-95 ${
                  completed
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:border-primary/50"
                }`}
                aria-label={
                  completed ? "Mark as incomplete" : "Mark as complete"
                }
              >
                {completed && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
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
            )}

            <div
              className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors xs:flex ${
                completed
                  ? "bg-muted text-muted-foreground"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {name ? name.charAt(0).toUpperCase() : "?"}
            </div>

            <div className="min-w-0 flex-1">
              <h3
                className={`truncate text-sm font-semibold transition-all ${
                  completed
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {name}
              </h3>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                <span>
                  Qty:{" "}
                  <span className="font-medium text-foreground">
                    {quantity}
                  </span>
                </span>
                {date && (
                  <>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                    <span>{new Date(date).toLocaleDateString()}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons styled with touch-friendly dimensions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {!completed && (
              <button
                type="button"
                onClick={() => onEdit(id, name, quantity)}
                className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground transition-all hover:bg-accent active:scale-95 sm:px-3"
              >
                Edit
              </button>
            )}
            <button
              type="button"
              onClick={() => onDelete(id)}
              className="rounded-lg bg-destructive/10 px-2.5 py-1.5 text-xs font-semibold text-destructive transition-all hover:bg-destructive hover:text-destructive-foreground active:scale-95 sm:px-3"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
};

export default ShoppingListItem;
