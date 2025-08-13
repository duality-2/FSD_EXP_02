import React from "react";
import { Link } from "react-router-dom";
import HeaderWrapper from "../components/header/HeaderWrapper";

const OrdersPage: React.FC = () => {
  return (
    <div className="orders-page">
      <HeaderWrapper />
      <main className="main">
        <div className="orders-content">
          <h1>Your Orders</h1>
          <div className="orders-placeholder">
            <p>No orders found.</p>
            <Link to="/" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrdersPage;
