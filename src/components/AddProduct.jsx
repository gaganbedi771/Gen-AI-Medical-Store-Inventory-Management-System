import React, { useContext, useRef } from "react";
import { ProductContext } from "../store/ProductContext.jsx";

const AddProduct = () => {
  const name = useRef();
  const description = useRef();
  const price = useRef();
  const quantity = useRef();

  const productCtx = useContext(ProductContext);

  const submitHandler = (e) => {
    e.preventDefault();
    const product = {
      name: name.current.value,
      description: description.current.value,
      price: price.current.value,
      quantity: quantity.current.value,
    };
    productCtx.addProduct(product);
    name.current.value=""
    description.current.value=""
    price.current.value=""
    quantity.current.value=""
  };

  return (
    <form className="bg-light shadow rounded p-4 mt-4" onSubmit={submitHandler}>
      <h3 className="mb-4 text-primary">Add Product</h3>

      <div className="d-flex gap-3 align-items-end">
        <div style={{ flex: 2 }}>
          <label className="form-label">Medicine Name</label>

          <input
            type="text"
            className="form-control"
            placeholder="Medicine Name"
            required
            ref={name}
          />
        </div>

        <div style={{ flex: 4 }}>
          <label className="form-label">Description</label>

          <input
            type="text"
            className="form-control"
            placeholder="Description"
            required
            ref={description}
          />
        </div>

        <div style={{ flex: 1 }}>
          <label className="form-label">Price</label>

          <input
            type="number"
            className="form-control"
            placeholder="price in RS"
            required
            ref={price}
          />
        </div>

        <div style={{ flex: 1 }}>
          <label className="form-label">Qty</label>

          <input
            type="number"
            className="form-control"
            required
            placeholder="No. of Strips"
            ref={quantity}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </div>
    </form>
  );
};

export default AddProduct;
