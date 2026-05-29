import React, { useContext } from "react";
import { CartContext } from "../store/CartContext";

const Cart = () => {
  const cartCtx = useContext(CartContext);
  let total=0;

  return (
    <div className="card shadow position-absolute p-3" style={{top:"70px", right: "20px",
    width: "450px",}}>
      <h3>Cart Items</h3>

      <table className="table table-hover align-middle">
        <thead className="table-primary">
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total Price</th>
          </tr>
        </thead>

        <tbody>
          {cartCtx.cartItems.map((item) => {
            total+=item.quantity * item.price
            return (
              <tr key={item.firebaseId}>
                <td>{item.name}</td>
                <td>₹{item.price}</td>
                <td>{item.quantity} Strips</td>
                <td>{item.quantity * item.price}</td>
                
              </tr>
            );
          })}
        </tbody>
      </table>
      <h4 className="m-auto">Total is Rs: {total}</h4>
      <button
        className="btn btn-success btn-sm"
        onClick={() => {
          cartCtx.clearCart();
        
        }}
      >
        Buy
      </button>
    </div>
  );
};

export default Cart;
