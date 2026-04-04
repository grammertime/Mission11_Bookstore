import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { BookList } from "./components/BookList";
import { Cart } from "./components/Cart";
import AdminBooks from "./components/AdminBooks";

function App() {
  // We preserve your local state toggle for the consumer storefront,
  // while delegating the top-level navigation to the React Router.
  const [view, setView] = useState<"list" | "cart">("list");

  return (
    <>
      <header className="bg-dark text-white text-center py-4 mb-4 shadow">
        <h1>Mission 12: Enterprise Bookstore Cart</h1>
      </header>

      <main>
        <Routes>
          {/* Consumer Storefront Route */}
          <Route
            path="/"
            element={
              <>
                {/* We use display styling to keep BookList mounted, preserving its pagination and category state */}
                <div style={{ display: view === "list" ? "block" : "none" }}>
                  <BookList onOpenCart={() => setView("cart")} />
                </div>

                {/* Cart only mounts when needed */}
                {view === "cart" && (
                  <Cart onContinueShopping={() => setView("list")} />
                )}
              </>
            }
          />

          {/* Admin API Route */}
          <Route path="/adminbooks" element={<AdminBooks />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
