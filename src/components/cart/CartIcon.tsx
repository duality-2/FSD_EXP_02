import React from "react";
import { useCart } from "../../context/CartContext";
import "../../styles/cart.css";

const CartIcon: React.FC = () => {
  const { state } = useCart();
  const itemCount = state.totalQuantity;

  return (
    <div className="cart-icon-container">
      <img src="/images/icons/cart-icon.png" alt="Cart" className="cart-icon" />
      {itemCount > 0 && <div className="cart-quantity">{itemCount}</div>}
    </div>
  );
};

export default CartIcon;
