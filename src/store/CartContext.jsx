import React, { createContext, useContext, useEffect, useState } from "react";
import { ProductContext } from "./ProductContext";

export const CartContext = createContext({
  isOpen: false,
  toggleCart: () => {},
  cartItems: [],
  addItems: (item) => {},
  clearCart: () => {},
});

const CartContextProvider = (props) => {
  const [cartItems, setCartItems] = useState([]);
  const productCtx = useContext(ProductContext);

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_FIREBASE_API}/cart.json`,
        );

        const data = await response.json();

        if (!data) {
          setCartItems([]);
          return;
        }

        const items = [];

        for (let key in data) {
          items.push({
            firebaseId: key,
            ...data[key],
          });
        }

        setCartItems(items);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCartItems();
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const toggleCart = () => {
    setIsOpen((pre) => !pre);
  };

  const addItems = async (item) => {
    const isExistingItem = cartItems.find(
      (cartItem) => cartItem.id === item.id,
    );

    if (isExistingItem) {
      const updatedItem = {
        ...isExistingItem,
        quantity: isExistingItem.quantity + 1,
      };

      setCartItems((prevCart) =>
        prevCart.map((cartItem) =>
          cartItem.id === item.id ? updatedItem : cartItem,
        ),
      );

      try {
        const response = await fetch(
          `${import.meta.env.VITE_FIREBASE_API}/cart/${isExistingItem.firebaseId}.json`,
          {
            method: "PATCH",
            body: JSON.stringify(updatedItem),
          },
        );
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_FIREBASE_API}/cart.json`,
          {
            method: "POST",
            body: JSON.stringify({ ...item }),
          },
        );
        const data = await response.json();
        const firebaseId = data.name;
        setCartItems((pre) => [...pre, { ...item, firebaseId }]);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const clearCart = () => {
    const boughtItems = cartItems.map((item) => {
      return { firebaseId: item.id, quantity: item.quantity };
    });

    productCtx.reduceQuantity(boughtItems);

    async function clearFirebaseCart() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_FIREBASE_API}/cart.json`,
          {
            method: "DELETE",
          },
        );
      } catch (error) {
        console.log(error.message);
      }
    }

    clearFirebaseCart();

    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ isOpen, toggleCart, cartItems, addItems, clearCart }}
    >
      {props.children}
    </CartContext.Provider>
  );
};

export default CartContextProvider;
