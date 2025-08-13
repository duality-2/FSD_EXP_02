import React from "react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import "../styles/cart.css";

const CheckoutPage: React.FC = () => {
  const { state, removeItem } = useCart();

  const formatPrice = (priceCents: number) => {
    return `$${(priceCents / 100).toFixed(2)}`;
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      {state.items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <a href="/" className="continue-shopping">Continue Shopping</a>
        </div>
      ) : (
        <div className="checkout-content">
          <h2>Your Cart Items</h2>
          <div className="cart-items">
            {state.items.map((item) => (
              <CartItem key={item.id} item={item} onRemove={removeItem} />
            ))}
          </div>
          <div className="total-amount">
            <h3>Total Amount: {formatPrice(state.totalAmount)}</h3>
          </div>
          <button className="proceed-button">Proceed to Payment</button>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
