import React, { useEffect, useState } from "react";
import AmazonHeader from "../components/header/AmazonHeader";
import ProductsGrid from "../components/products/ProductsGrid";
import { Product } from "../data/types";
import { fetchProducts } from "../services/productsService";
import { useProductSearch } from "../hooks/useProductSearch";

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Use the custom search hook
  const {
    searchTerm,
    filteredProducts,
    searchInputRef,
    clearSearch,
    handleSearchChange,
  } = useProductSearch(products);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const productsData = await fetchProducts();
        setProducts(productsData);
        setError(null);
      } catch (error) {
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div>
      <AmazonHeader
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onClearSearch={clearSearch}
        searchInputRef={searchInputRef}
      />
      <main className="main">
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <>
            {searchTerm && (
              <div className="search-results-info">
                Showing {filteredProducts.length} results for "{searchTerm}"
                {filteredProducts.length === 0 && (
                  <p>No products found. Try a different search term.</p>
                )}
              </div>
            )}
            <ProductsGrid products={filteredProducts} />
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;
