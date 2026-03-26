import { useCart } from "../context/CartContext";

interface CartProps {
  onContinueShopping: () => void;
}

export const Cart = ({ onContinueShopping }: CartProps) => {
  const { cart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Your Shopping Cart</h2>
        <button
          className="btn btn-outline-secondary fw-bold"
          onClick={onContinueShopping}
        >
          &laquo; Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="alert alert-info text-center py-5">
          <h4>Your cart is empty.</h4>
          <p>Looks like you haven't added any books yet.</p>
          <button className="btn btn-primary mt-3" onClick={onContinueShopping}>
            Browse Books
          </button>
        </div>
      ) : (
        <>
          <div className="table-responsive shadow-sm mb-4">
            <table className="table table-hover table-bordered align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th>Book</th>
                  <th className="text-center">Price</th>
                  <th className="text-center" style={{ width: "150px" }}>
                    Quantity
                  </th>
                  <th className="text-end">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.book.bookId}>
                    <td>
                      <span className="fw-bold d-block">{item.book.title}</span>
                      <small className="text-muted">{item.book.author}</small>
                    </td>
                    <td className="text-center">
                      ${item.book.price.toFixed(2)}
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control text-center"
                        value={item.quantity}
                        min="0"
                        onChange={(e) =>
                          updateQuantity(
                            item.book.bookId,
                            Number(e.target.value),
                          )
                        }
                      />
                    </td>
                    <td className="text-end fw-bold">
                      ${(item.book.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card shadow-sm ms-auto" style={{ maxWidth: "400px" }}>
            <div className="card-body text-end">
              <h4 className="card-title d-flex justify-content-between mb-3">
                <span>Grand Total:</span>
                <span className="text-success">${cartTotal.toFixed(2)}</span>
              </h4>
              <button className="btn btn-success w-100 fw-bold fs-5">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
