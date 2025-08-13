import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { CartItem } from "../data/types";

interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
}

interface CartContextType {
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

interface CartAction {
  type: "ADD_ITEM" | "REMOVE_ITEM" | "CLEAR_CART";
  payload?: CartItem | { id: string };
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export { CartContext };

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM":
      if (action.payload && 'name' in action.payload) {
        const updatedItems = [...state.items, action.payload as CartItem];
        const updatedTotalQuantity = state.totalQuantity + 1;
        const updatedTotalAmount = state.totalAmount + (action.payload as CartItem).priceCents;
        return {
          ...state,
          items: updatedItems,
          totalQuantity: updatedTotalQuantity,
          totalAmount: updatedTotalAmount,
        };
      }
      return state;
    case "REMOVE_ITEM":
      if (action.payload && 'id' in action.payload) {
        const filteredItems = state.items.filter(
          (item) => item.id !== action.payload!.id
        );
        const itemToRemove = state.items.find(
          (item) => item.id === action.payload!.id
        );
        const newTotalQuantity = state.totalQuantity - 1;
        const newTotalAmount =
          state.totalAmount - (itemToRemove ? itemToRemove.priceCents : 0);
        return {
          ...state,
          items: filteredItems,
          totalQuantity: newTotalQuantity,
          totalAmount: newTotalAmount,
        };
      }
      return state;
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item: CartItem) => {
    dispatch({ type: "ADD_ITEM", payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
