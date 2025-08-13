import { useState, useMemo, useRef, useCallback } from "react";
import { Product } from "../data/types";

interface UseProductSearchReturn {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredProducts: Product[];
  searchInputRef: React.RefObject<HTMLInputElement>;
  clearSearch: () => void;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const useProductSearch = (
  products: Product[]
): UseProductSearchReturn => {
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return products;
    }

    const lowercaseSearchTerm = searchTerm.toLowerCase();

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowercaseSearchTerm) ||
        product.keywords.some((keyword) =>
          keyword.toLowerCase().includes(lowercaseSearchTerm)
        )
    );
  }, [products, searchTerm]);

  // Handle search input change
  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(event.target.value);
    },
    []
  );

  // Clear search function
  const clearSearch = useCallback(() => {
    setSearchTerm("");
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return {
    searchTerm,
    setSearchTerm,
    filteredProducts,
    searchInputRef,
    clearSearch,
    handleSearchChange,
  };
};
