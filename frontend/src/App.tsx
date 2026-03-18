import { BookList } from "./components/BookList";

function App() {
  return (
    <>
      <header className="bg-dark text-white text-center py-4 mb-4 shadow">
        <h1>Mission 11: Enterprise Bookstore</h1>
      </header>
      <main>
        <BookList />
      </main>
    </>
  );
}

export default App;
