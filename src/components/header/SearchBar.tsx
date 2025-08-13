import React from "react";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  onClearSearch,
  searchInputRef,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      onClearSearch();
    }
  };

  return (
    <div className="amazon-header-middle-section">
      <div className="search-container">
        <input
          ref={searchInputRef}
          className="search-bar"
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={onSearchChange}
          onKeyDown={handleKeyDown}
        />
        {searchTerm && (
          <button
            className="clear-search-button"
            onClick={onClearSearch}
            type="button"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
        <button className="search-button" type="button">
          <img
            className="search-icon"
            src="/images/icons/search-icon.png"
            alt="Search"
          />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
