import Counter from "./components/Counter";
import Form from "./components/Form";
import Navbar from "./components/Navbar";
import Todo from "./components/Todo";
import ShoppingList from "./components/ShoppingList";
import { PopoverProvider } from "./libs/PopoverContext";

const App = () => {
  return (
    <PopoverProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Navbar />

          <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {/* Form */}
              <Form />

              {/* Counter */}
              <Counter />

              {/* Todo */}
              <Todo />

              {/* Shopping List */}
              <ShoppingList />
            </div>
          </main>
        </div>
    </PopoverProvider>
  );
};

export default App;
