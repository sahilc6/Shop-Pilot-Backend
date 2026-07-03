import React, { createContext, useContext, useState } from 'react';

export const InventoryContext = createContext();

export const InventoryProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);

  const addToInventory = (product) => {
    setInventory(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromInventory = (productId) => {
    setInventory(prev => prev.filter(item => item.id !== productId));
  };

  const increaseQuantity = (productId) => {
    setInventory(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setInventory(prev =>
      prev
        .map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  return (
    <InventoryContext.Provider
      value={{
        inventory,
        setInventory, // ✅ exposed so we can clear inventory from BillingScreen
        addToInventory,
        removeFromInventory,
        increaseQuantity,
        decreaseQuantity
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}; // ✅ Properly closed function

export const useInventory = () => useContext(InventoryContext);
