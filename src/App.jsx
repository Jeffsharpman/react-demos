import Counter from './components/Counter';
import Form from './components/Form';
import Navbar from './components/Navbar'
import Todo from './components/Todo';

const App = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {/* Form */}
          <section className="flex items-start justify-center">
            <Form />
          </section>

          {/* Counter */}
          <section className="flex items-start justify-center">
            <Counter />
          </section>

          {/* Todo */}
          <section className="flex items-start justify-center lg:col-span-2 xl:col-span-1">
            <Todo />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App