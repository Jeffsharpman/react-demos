import React, { useState } from "react";
import { Card, CardDescription, CardHeader } from "./Card";
import EmptyState from "./EmptyState";
import ListItem from "./ListItem";
import Input from "./Input";
import Button from "./Button";
import { usePopover } from "../libs/PopoverContext";

const initialShoppingList = [
  { id: 1, name: "Groceries", quantity: 2, date: "2026-02-10" },
  { id: 2, name: "Drinks", quantity: 2, date: "2026-03-05" },
];

const ShoppingList = () => {
  const [shoppingList, setShoppingList] = useState(initialShoppingList);

  const [inputName, setInputName] = useState("");
  const [inputQuantity, setInputQuantity] = useState("");

  const [editInputName, setEditInputName] = useState("");
  const [editInputQuantity, setEditInputQuantity] = useState("");

  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditingId, setIsEditingId] = useState(null);

  // Consume global toast context
  const { showPopover } = usePopover();

  const addShoppingList = () => {
    const name = inputName.trim();
    const quantity = Number(inputQuantity);

    if (!name || !quantity || quantity < 1) return;

    const newShoppingList = {
      id: Date.now(),
      name,
      quantity,
      date: new Date().toISOString(),
    };

    setShoppingList((prev) => [...prev, newShoppingList]);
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

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Shopping List
            </h2>
            <CardDescription className="mt-1">
              Keep track of your shopping list and stay organized.
            </CardDescription>
          </div>

          {shoppingList.length > 0 && (
            <span className="hidden rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
              {shoppingList.length}{" "}
              {shoppingList.length === 1 ? "item" : "items"}
            </span>
          )}
        </div>
      </CardHeader>

      {/* Add Form */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="shopping-item"
            className="mb-2 block text-sm font-medium text-foreground"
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

        <div className="sm:w-32">
          <label
            htmlFor="shopping-quantity"
            className="mb-2 block text-sm font-medium text-foreground"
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

        <Button value="Add" handleClick={addShoppingList} />
      </div>

      {/* List */}
      {shoppingList.length > 0 ? (
        <ul className="space-y-3">
          {shoppingList.map(({ id, name, quantity, date }) => {
            const isEditing = isUpdating && isEditingId === id;

            return (
              <ListItem key={id}>
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="flex-1">
                        <label
                          htmlFor={`edit-name-${id}`}
                          className="mb-2 block text-xs font-medium text-muted-foreground"
                        >
                          Product
                        </label>
                        <Input
                          type="text"
                          id={`edit-name-${id}`}
                          name={`edit-name-${id}`}
                          value={editInputName}
                          handleChange={(e) =>
                            setEditInputName(e.target.value)
                          }
                          placeholder="Update product..."
                        />
                      </div>

                      <div className="sm:w-32">
                        <label
                          htmlFor={`edit-quantity-${id}`}
                          className="mb-2 block text-xs font-medium text-muted-foreground"
                        >
                          Quantity
                        </label>
                        <Input
                          type="number"
                          id={`edit-quantity-${id}`}
                          name={`edit-quantity-${id}`}
                          min="1"
                          value={editInputQuantity}
                          handleChange={(e) =>
                            setEditInputQuantity(e.target.value)
                          }
                          placeholder="Qty"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        value="Update"
                        handleClick={() => updateShoppingList(id)}
                      />
                      <button
                        type="button"
                        onClick={cancelList}
                        className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary">
                          {name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-foreground">
                            {name}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            <span>
                              Quantity:{" "}
                              <span className="font-medium text-foreground">
                                {quantity}
                              </span>
                            </span>
                            <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 sm:block" />
                            <span>
                              {new Date(date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => editList(id, name, quantity)}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteShoppingList(id)}
                        className="rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive transition hover:bg-destructive hover:text-destructive-foreground"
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
        <EmptyState
          header="No Shopping List yet"
          description="Add your first Shopping List above to get started."
        />
      )}
    </Card>
  );
};

export default ShoppingList;