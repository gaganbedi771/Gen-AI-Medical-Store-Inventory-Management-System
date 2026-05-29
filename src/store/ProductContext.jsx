import React, { createContext, useEffect, useState } from "react";

export const ProductContext = createContext({
  products: [],
  addProduct: (item) => {},
  reduceQuantity: (list) => {},
});

const ProductContextProvider = (props) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_FIREBASE_API}/products.json`,
        );
        const data = await response.json();
        const fetchedItems = [];
        for (let key in data) {
          fetchedItems.push({
            firebaseId: key,
            ...data[key],
          });
        }
        setProducts(fetchedItems);
      } catch (error) {
        console.log(error);
      }
    }

    fetchData();
  }, []);

  const addProduct = (item) => {
    async function uploadData(data) {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_FIREBASE_API}/products.json`,
          {
            method: "POST",
            body: JSON.stringify(item),
          },
        );
        const data = await response.json();
        const firebaseId = data.name;

        setProducts((pre) => {
          return [...pre, { firebaseId, ...item }];
        });
      } catch (error) {
        console.log(error);
      }
    }

    uploadData(item);
  };

  const reduceQuantity = async (list) => {
    setProducts((pre) => {
      return pre.map((prod) => {
        const found = list.find((b) => b.firebaseId == prod.firebaseId);
        if (found) {
          return {
            ...prod,
            quantity: prod.quantity - found.quantity,
          };
        }
        return prod;
      });
    });

    try {
      const productUpdatePromiseList = list.map((item) => {
        const product = products.find((p) => p.firebaseId === item.firebaseId);
        if (!product) {
          return;
        }
        const updatedQuantity = product.quantity - item.quantity;

        return fetch(
          `${import.meta.env.VITE_FIREBASE_API}/products/${item.firebaseId}.json`,
          {
            method: "PATCH",
            body: JSON.stringify({ quantity: updatedQuantity }),
          },
        );
      });

      await Promise.all(productUpdatePromiseList);
      console.log("done");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, reduceQuantity }}>
      {props.children}
    </ProductContext.Provider>
  );
};

export default ProductContextProvider;
