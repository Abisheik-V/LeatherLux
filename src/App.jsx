import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import './assets/style/style.css'
import Index from './components/Index.jsx'
import Collections from './components/Collections.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Cart from './components/Cart.jsx'
import Checkout from './components/Checkout.jsx'
import Receipt from './components/Receipt.jsx'
import Login from './components/Login.jsx'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Details from './components/Details.jsx'

function App() {
  const [cartItems, setCartItems] = useState([])
  useEffect(() => {
    import('aos').then(({ default: AOS }) => {
      AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' })
    })
  }, [])

  const addToCart = (product) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id && p.size === product.size)
      if (idx !== -1) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + (product.qty || 1) }
        return copy
      }
      return [...prev, { ...product, qty: product.qty || 1 }]
    })
  }

  const updateQty = (id, size, delta) => {
    setCartItems((prev) => prev.map(it => (it.id === id && it.size === size) ? { ...it, qty: Math.max(1, it.qty + delta) } : it))
  }

  const removeItem = (id, size) => {
    setCartItems((prev) => prev.filter(it => !(it.id === id && it.size === size)))
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Index onAddToCart={addToCart} />} />
        <Route path="/collections" element={<Collections onAddToCart={addToCart} />} />
        <Route path="/product/:id" element={<Details onAddToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart items={cartItems} onUpdateQty={updateQty} onRemove={removeItem} />} />
        <Route path="/checkout" element={<Checkout items={cartItems} />} />
        <Route path="/receipt" element={<Receipt />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App

