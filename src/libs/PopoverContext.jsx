import { createContext, useCallback, useContext, useState } from "react";
import Popover from "../components/Popover";

export const PopoverContext = createContext(null);

export const PopoverProvider = ({ children }) => {
  const [popovers, setPopovers] = useState([]);

  const showPopover = useCallback(
    (message, type = "success", duration = 5000) => {
      const id = Date.now() + Math.random();
      setPopovers((prev) => [...prev, { id, message, type, duration }]);
    },
    [],
  );
  const removePopover = useCallback((id) => {
    setPopovers((prev) => prev.filter((popover) => popover.id !== id));
  }, []);

  return (
    <PopoverContext.Provider value={{ showPopover, removePopover }}>
      {children}
      <Popover popovers={popovers} onDismiss={removePopover} />
    </PopoverContext.Provider>
  );
};

export const usePopover = () => {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
