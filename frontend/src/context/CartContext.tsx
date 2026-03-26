import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Book, CartItem } from "../types/Book";

interface CartContextType {
  cart: CartItem[];
  addToCart: (book: Book) => void;
  updateQuantity: (bookId: number, quantity: number) => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  // Initialize state directly from sessionStorage so it survives reloads
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = sessionStorage.getItem("bookstore_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Whenever the cart state changes, serialize it back to sessionStorage
  useEffect(() => {
    sessionStorage.setItem("bookstore_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (book: Book) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.book.bookId === book.bookId,
      );
      if (existingItem) {
        // Book exists, increment quantity immutably
        return prevCart.map((item) =>
          item.book.bookId === book.bookId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // New book, add to cart
      return [...prevCart, { book, quantity: 1 }];
    });
  };

  const updateQuantity = (bookId: number, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        // Remove item if quantity drops to 0 or below
        return prevCart.filter((item) => item.book.bookId !== bookId);
      }
      return prevCart.map((item) =>
        item.book.bookId === bookId ? { ...item, quantity } : item,
      );
    });
  };

  // Derive totals dynamically
  const cartTotal = cart.reduce(
    (total, item) => total + item.book.price * item.quantity,
    0,
  );
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, cartTotal, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to consume the context safely
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
