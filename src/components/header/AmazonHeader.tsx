import React from "react";
import { Link } from "react-router-dom";
import "../../styles/header.css";
import SearchBar from "./SearchBar";
import CartIcon from "../cart/CartIcon";

interface AmazonHeaderProps {
  searchTerm: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
}

const AmazonHeader: React.FC<AmazonHeaderProps> = ({
  searchTerm,
  onSearchChange,
  onClearSearch,
  searchInputRef,
}) => {
  return (
    <div className="amazon-header">
      <div className="amazon-header-left-section">
        <Link to="/" className="header-link">
          <img
            className="amazon-logo"
            src="/images/amazon-logo-white.png"
            alt="Amazon Logo"
          />
          <img
            className="amazon-mobile-logo"
            src="/images/amazon-mobile-logo-white.png"
            alt="Amazon Mobile Logo"
          />
        </Link>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        onClearSearch={onClearSearch}
        searchInputRef={searchInputRef}
      />

      <div className="amazon-header-right-section">
        <Link className="orders-link header-link" to="/orders">
          <span className="returns-text">Returns</span>
          <span className="orders-text">& Orders</span>
        </Link>

        <Link className="cart-link header-link" to="/checkout">
          <CartIcon />
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>
  );
};

export default AmazonHeader;
