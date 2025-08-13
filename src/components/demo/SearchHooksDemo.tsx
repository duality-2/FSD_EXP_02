import React from "react";

/**
 * Demo Component - React Hooks Used in Product Search Feature
 *
 * This component demonstrates all the React hooks used in the search functionality:
 *
 * 1. useRef - Used for direct DOM access to the search input
 * 2. useState - Used for managing search term state
 * 3. useMemo - Used for optimizing product filtering performance
 * 4. useCallback - Used for optimizing event handlers
 * 5. useEffect - Used for side effects (focus management, etc.)
 */

const SearchHooksDemo: React.FC = () => {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f9f9f9",
        margin: "20px",
        borderRadius: "8px",
      }}
    >
      <h2>🚀 React Hooks Used in Product Search Feature</h2>

      <div style={{ marginTop: "20px" }}>
        <h3>1. useRef Hook</h3>
        <p>
          <strong>Purpose:</strong> Direct DOM access to search input for focus
          management
        </p>
        <code
          style={{
            backgroundColor: "#e8e8e8",
            padding: "5px",
            borderRadius: "3px",
          }}
        >
          {`const searchInputRef = useRef<HTMLInputElement>(null);`}
        </code>
        <p>
          <strong>Benefits:</strong> Avoids unnecessary re-renders when
          focusing/clearing input
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>2. useState Hook</h3>
        <p>
          <strong>Purpose:</strong> Managing search term state
        </p>
        <code
          style={{
            backgroundColor: "#e8e8e8",
            padding: "5px",
            borderRadius: "3px",
          }}
        >
          {`const [searchTerm, setSearchTerm] = useState('');`}
        </code>
        <p>
          <strong>Benefits:</strong> Simple state management for user input
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>3. useMemo Hook</h3>
        <p>
          <strong>Purpose:</strong> Optimizing product filtering performance
        </p>
        <code
          style={{
            backgroundColor: "#e8e8e8",
            padding: "5px",
            borderRadius: "3px",
          }}
        >
          {`const filteredProducts = useMemo(() => filterLogic, [products, searchTerm]);`}
        </code>
        <p>
          <strong>Benefits:</strong> Only re-filters when products or searchTerm
          changes
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>4. useCallback Hook</h3>
        <p>
          <strong>Purpose:</strong> Optimizing event handler functions
        </p>
        <code
          style={{
            backgroundColor: "#e8e8e8",
            padding: "5px",
            borderRadius: "3px",
          }}
        >
          {`const handleSearchChange = useCallback((event) => logic, []);`}
        </code>
        <p>
          <strong>Benefits:</strong> Prevents unnecessary re-renders of child
          components
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>5. Custom Hook Pattern</h3>
        <p>
          <strong>Purpose:</strong> Encapsulating search logic in reusable hook
        </p>
        <code
          style={{
            backgroundColor: "#e8e8e8",
            padding: "5px",
            borderRadius: "3px",
          }}
        >
          {`const useProductSearch = (products) => { /* hook logic */ };`}
        </code>
        <p>
          <strong>Benefits:</strong> Reusable, testable, and clean separation of
          concerns
        </p>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#d4edda",
          borderRadius: "5px",
          border: "1px solid #c3e6cb",
        }}
      >
        <h3>✅ Features Implemented:</h3>
        <ul>
          <li>Real-time product search as you type</li>
          <li>Search by product name and keywords</li>
          <li>Clear search functionality with 'X' button</li>
          <li>Keyboard support (Escape to clear)</li>
          <li>Search results counter</li>
          <li>Performance optimized with useMemo and useCallback</li>
          <li>Focus management with useRef</li>
        </ul>
      </div>
    </div>
  );
};

export default SearchHooksDemo;
