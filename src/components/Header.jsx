import React, { useContext } from 'react'
import { CartContext } from '../store/CartContext'

const Header = () => {
  const cartCtx=useContext(CartContext);

  return (
    <div className='d-flex justify-content-between align-items-center p-3 border-bottom bg-primary text-white shadow'>
        <h1>Medical Store Inventory</h1>
        <button className='btn btn-outline-light shadow' onClick={()=>{cartCtx.toggleCart()}}>Cart {cartCtx.cartItems.length}</button>
    </div>
  )
}

export default Header

