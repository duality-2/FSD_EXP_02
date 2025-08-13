import React from "react";
import { Product } from "../../data/types";
import { useCart } from "../../context/CartContext";
import "../../styles/products.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    const cartItem = {
      id: product.id,
      name: product.name,
      priceCents: product.priceCents,
      image: product.image,
      quantity: 1,
    };
    addItem(cartItem);
  };

  const formatPrice = (priceCents: number) => {
    return `$${(priceCents / 100).toFixed(2)}`;
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3 className="product-title">{product.name}</h3>
      <div className="product-rating">
        <span className="stars">{'★'.repeat(Math.floor(product.rating.stars))}</span>
        <span className="rating-count">({product.rating.count})</span>
      </div>
      <p className="product-price">{formatPrice(product.priceCents)}</p>
      <button className="add-to-cart-button" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
