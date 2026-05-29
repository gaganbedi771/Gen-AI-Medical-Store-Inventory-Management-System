import React,{useContext} from 'react'
import Header from './components/Header'
import AddProduct from './components/AddProduct'
import ProductList from './components/ProductList'
import { CartContext } from './store/CartContext'
import Cart from './components/Cart'
import ChatAgent from './components/ChatAgent'

const App = () => {
  const cartCtx=useContext(CartContext);

  return (
    <>
    {cartCtx.isOpen && <Cart></Cart>}
    <Header></Header>
    <AddProduct></AddProduct>
    <ProductList></ProductList>
    <ChatAgent></ChatAgent>
    </>
  )
}

export default App