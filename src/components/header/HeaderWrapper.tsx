import React from "react";
import AmazonHeader from "./AmazonHeader";
import { useProductSearch } from "../../hooks/useProductSearch";

interface HeaderWrapperProps {
  onSearch?: (searchTerm: string, filteredProducts: any[]) => void;
}

const HeaderWrapper: React.FC<HeaderWrapperProps> = ({ onSearch }) => {
  // For pages that don't need search, use empty products array
  const { searchTerm, searchInputRef, clearSearch, handleSearchChange } =
    useProductSearch([]);

  return (
    <AmazonHeader
      searchTerm={searchTerm}
      onSearchChange={handleSearchChange}
      onClearSearch={clearSearch}
      searchInputRef={searchInputRef}
    />
  );
};

export default HeaderWrapper;
