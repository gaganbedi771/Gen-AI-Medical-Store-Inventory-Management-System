import React, { useContext } from "react";
import { ProductContext } from "../store/ProductContext";
import { CartContext } from "../store/CartContext";

const ProductList = () => {
  const productCtx = useContext(ProductContext);
  const cartCtx = useContext(CartContext);

  return (
    <div className="bg-light shadow rounded p-4 mt-4">
      <h3 className="text-primary mb-4">Products List</h3>
      <table className="table table-hover align-middle">
        <thead className="table-primary">
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
 
        <tbody>
          {productCtx.products.map((product) => {
            return (
              <tr key={product.firebaseId}>
                <td>{product.name}</td>
                <td>{product.description}</td>
                <td>₹{product.price}</td>
                <td>{product.quantity} Strips</td>

                <td>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => {
                      cartCtx.addItems({id:product.firebaseId,name:product.name,price:product.price,quantity:1});
                    }}
                  >
                    Add To Cart
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>

      </table>
    </div>
  );
};

export default ProductList;


