import React, { useState } from "react";
import { Card, CardDescription, CardHeader } from "./Card";
import EmptyState from "./EmptyState";
import ShoppingListItem from "./ShoppingListItem";
import Input from "./Input";
import Button from "./Button";
import { usePopover } from "../libs/PopoverContext";
import { ShoppingCart } from "lucide-react";

const initialShoppingList = [
  {
    id: 1,
    name: "Groceries",
    quantity: 2,
    date: "2026-02-10",
    completed: false,
  },
  {
    id: 2,
    name: "Drinks",
    quantity: 2,
    date: "2026-03-05",
    completed: true,
  },
];

const ShoppingList = () => {
  const [shoppingList, setShoppingList] = useState(initialShoppingList);

  const [inputName, setInputName] = useState("");
  const [inputQuantity, setInputQuantity] = useState("");

  const [editInputName, setEditInputName] = useState("");
  const [editInputQuantity, setEditInputQuantity] = useState("");

  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditingId, setIsEditingId] = useState(null);

  // Consume global popover context
  const { showPopover } = usePopover();

  const addShoppingList = (e) => {
    if (e) e.preventDefault();
    const name = inputName.trim();
    const quantity = Number(inputQuantity);

    if (!name || !quantity || quantity < 1) return;

    const newShoppingList = {
      id: Date.now(),
      name,
      quantity,
      date: new Date().toISOString(),
      completed: false,
    };

    setShoppingList((prev) => [newShoppingList, ...prev]);
    setInputName("");
    setInputQuantity("");
    showPopover("Shopping item added successfully!", "success");
  };

  const updateShoppingList = (id) => {
    const name = editInputName.trim();
    const quantity = Number(editInputQuantity);

    if (!name || !quantity || quantity < 1) return;

    setShoppingList((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, name, quantity, date: new Date().toISOString() }
          : item,
      ),
    );

    cancelList();
    showPopover("Shopping item updated successfully!", "info");
  };

  const deleteShoppingList = (id) => {
    setShoppingList((prev) => prev.filter((item) => item.id !== id));

    if (isEditingId === id) {
      cancelList();
    }

    showPopover("Shopping item deleted successfully!", "danger");
  };

  const toggleComplete = (id) => {
    setShoppingList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updatedStatus = !item.completed;
          showPopover(
            `Marked "${item.name}" as ${updatedStatus ? "completed" : "pending"}`,
            "info",
          );
          return { ...item, completed: updatedStatus };
        }
        return item;
      }),
    );
  };

  const editList = (id, name, quantity) => {
    setIsEditingId(id);
    setIsUpdating(true);
    setEditInputName(name);
    setEditInputQuantity(String(quantity));
  };

  const cancelList = () => {
    setIsEditingId(null);
    setIsUpdating(false);
    setEditInputName("");
    setEditInputQuantity("");
  };

  const completedCount = shoppingList.filter((i) => i.completed).length;

  return (
    <Card className="mx-auto w-full max-w-2xl border-border bg-card/90 backdrop-blur-xl text-card-foreground shadow-2xl rounded-3xl p-6 sm:p-8">
      {/* Header section */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <span className="mb-2 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
            Inventory
          </span>
          <CardHeader className="p-0">
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground italic sm:text-2xl">
              Shopping List.
            </h2>
          </CardHeader>
          <CardDescription className="mt-1 text-xs uppercase tracking-wider opacity-80">
            Keep track of your purchases and stay organized.
          </CardDescription>
        </div>

        {shoppingList.length > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-2xl border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-primary shadow-[0_0_15px_-5px_var(--color-primary)]">
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>{completedCount}</span>/<span>{shoppingList.length}</span>{" "}
            Done
          </span>
        )}
      </div>

      {/* Add Form */}
      <form
        onSubmit={addShoppingList}
        className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end border-b border-border pb-6"
      >
        <div className="flex-1 space-y-2">
          <label
            htmlFor="shopping-item"
            className="text-xs font-black uppercase tracking-wider text-muted-foreground"
          >
            Product
          </label>
          <Input
            type="text"
            id="shopping-item"
            name="shopping-item"
            value={inputName}
            handleChange={(e) => setInputName(e.target.value)}
            placeholder="Add a product..."
          />
        </div>

        <div className="sm:w-36 space-y-2">
          <label
            htmlFor="shopping-quantity"
            className="text-xs font-black uppercase tracking-wider text-muted-foreground"
          >
            Quantity
          </label>
          <Input
            type="number"
            id="shopping-quantity"
            name="shopping-quantity"
            min="1"
            value={inputQuantity}
            handleChange={(e) => setInputQuantity(e.target.value)}
            placeholder="Qty"
          />
        </div>

        <Button
          value="Add Item"
          handleClick={addShoppingList}
          variant="primary"
          disabled={
            !inputName.trim() || !inputQuantity || Number(inputQuantity) < 1
          }
        />
      </form>

      {/* Shopping List Items */}
      {shoppingList.length > 0 ? (
        <ul className="space-y-3.5">
          {shoppingList.map((item) => {
            const isEditing = isUpdating && isEditingId === item.id;

            return (
              <ShoppingListItem
                key={item.id}
                item={item}
                isEditing={isEditing}
                editInputName={editInputName}
                setEditInputName={setEditInputName}
                editInputQuantity={editInputQuantity}
                setEditInputQuantity={setEditInputQuantity}
                onUpdate={updateShoppingList}
                onCancel={cancelList}
                onEdit={editList}
                onDelete={deleteShoppingList}
                onToggleComplete={toggleComplete}
              />
            );
          })}
        </ul>
      ) : (
        <EmptyState
          header="No Shopping List yet"
          description="Add your first shopping item above to get started."
        />
      )}
    </Card>
  );
};

export default ShoppingList;
