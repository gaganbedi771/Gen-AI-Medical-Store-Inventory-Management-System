import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CartContextProvider from "./store/CartContext.jsx";
import ProductContextProvider from "./store/ProductContext.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

createRoot(document.getElementById("root")).render(
  
    <ProductContextProvider>
      <CartContextProvider>
      <App />

      </CartContextProvider>
    </ProductContextProvider>
);
