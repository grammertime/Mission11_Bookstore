import { useState } from "react";
import { BookList } from "./components/BookList";
import { Cart } from "./components/Cart";

function App() {
  const [view, setView] = useState<"list" | "cart">("list");

  return (
    <>
      <header className="bg-dark text-white text-center py-4 mb-4 shadow">
        <h1>Mission 12: Enterprise Bookstore Cart</h1>
      </header>

      <main>
        {/* We use display styling to keep BookList mounted, preserving its pagination and category state */}
        <div style={{ display: view === "list" ? "block" : "none" }}>
          <BookList onOpenCart={() => setView("cart")} />
        </div>

        {/* Cart only mounts when needed */}
        {view === "cart" && <Cart onContinueShopping={() => setView("list")} />}
      </main>
    </>
  );
}

export default App;
