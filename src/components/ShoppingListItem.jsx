import React from "react";
import Input from "./Input";
import Button from "./Button";
import { Check, Edit2, Trash2, X } from "lucide-react";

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
      className={`rounded-3xl border transition-all duration-300 backdrop-blur-xl ${
        completed
          ? "border-border/30 bg-card/40 opacity-60"
          : "border-border/60 bg-card/80 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
      } p-4 sm:p-5`}
    >
      {isEditing ? (
        <div className="space-y-4">
          {/* Edit Inputs */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <label
                htmlFor={`edit-name-${id}`}
                className="text-xs font-black uppercase tracking-wider text-muted-foreground"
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

            <div className="w-full sm:w-36 space-y-2">
              <label
                htmlFor={`edit-quantity-${id}`}
                className="text-xs font-black uppercase tracking-wider text-muted-foreground"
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

          {/* Edit Action Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <div className="flex-1 sm:flex-none">
              <Button
                value="Update"
                handleClick={() => onUpdate(id)}
                variant="primary"
              />
            </div>
            <button
              type="button"
              onClick={onCancel}
              className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl border border-border bg-card/60 px-5 py-3 text-xs font-black uppercase tracking-widest text-muted-foreground backdrop-blur-md transition-all hover:bg-muted hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* Main info row: Checkbox, Avatar, Title/Details */}
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            {onToggleComplete && (
              <button
                type="button"
                onClick={() => onToggleComplete(id)}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 cursor-pointer active:scale-95 ${
                  completed
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_0_12px_var(--color-primary)]"
                    : "border-border bg-card/60 text-transparent hover:border-primary/50"
                }`}
                aria-label={
                  completed ? "Mark as incomplete" : "Mark as complete"
                }
              >
                <Check
                  className={`h-4 w-4 stroke-[3] ${completed ? "opacity-100" : "opacity-0"}`}
                />
              </button>
            )}

            <div
              className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-black italic tracking-tighter transition-all sm:flex ${
                completed
                  ? "bg-muted/40 text-muted-foreground border border-border/40"
                  : "bg-primary/10 text-primary border border-primary/30 shadow-md shadow-primary/10"
              }`}
            >
              {name ? name.charAt(0).toUpperCase() : "?"}
            </div>

            <div className="min-w-0 flex-1">
              <h3
                className={`truncate text-xs font-black uppercase tracking-wider transition-all italic ${
                  completed
                    ? "text-muted-foreground line-through opacity-70"
                    : "text-foreground"
                }`}
              >
                {name}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>
                  QTY:{" "}
                  <span className="font-mono text-primary font-black">
                    {quantity}
                  </span>
                </span>
                {date && (
                  <>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span>{new Date(date).toLocaleDateString()}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex shrink-0 items-center gap-2">
            {!completed && (
              <button
                type="button"
                onClick={() => onEdit(id, name, quantity)}
                className="flex items-center gap-1.5 rounded-2xl border border-border bg-card/60 px-3.5 py-2 text-[10px] font-black uppercase tracking-widest text-foreground backdrop-blur-md transition-all hover:bg-muted hover:border-primary/30 active:scale-95 cursor-pointer"
                aria-label="Edit item"
              >
                <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="hidden sm:inline">Edit</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onDelete(id)}
              className="flex items-center gap-1.5 rounded-2xl border border-destructive/20 bg-destructive/10 px-3.5 py-2 text-[10px] font-black uppercase tracking-widest text-destructive backdrop-blur-md transition-all hover:bg-destructive hover:text-destructive-foreground active:scale-95 cursor-pointer"
              aria-label="Delete item"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        </div>
      )}
    </li>
  );
};

export default ShoppingListItem;
