import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HomeProduct from './HomeProduct/HomeProduct.jsx'
import png1 from './assets/pen1.jpg'
import book from './assets/book.webp'
import { BrowserRouter as Router,Route,Routes,Link } from 'react-router-dom'
import Cart from './Cart/Cart.jsx'
import ProdForm from './ProdForm.jsx'

function App() {
  

  return (
    <>
      <Router>
          <header className='Header'>
          <h1>SF Store</h1>
          <nav className='navLink'>
            <Link to="/Home" className="Link" >Home</Link>
            <Link to="/addprod" className="Link" >Add Product </Link>
            {/* <Link to="/" className="Link" >Home</Link> */}
          </nav>
        </header>
        <Routes>
          <Route path='/Home' element={<HomeProduct/>}/>
          

          <Route path='/addprod' element={<ProdForm/>}/>
        </Routes>
        
      </Router>
    </>
  )
}

export default App
