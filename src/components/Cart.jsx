import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

const GST_RATE = 0.18 // change if needed

function formatINR(n) {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
  } catch {
    return `₹${Number(n).toLocaleString('en-IN')}`
  }
}

export default function Cart({ items = [], onUpdateQty = () => {}, onRemove = () => {} }) {
  
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' })
  }, [])

  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)
  const gst = Math.round(subtotal * GST_RATE)
  const total = subtotal + gst

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light sticky-top bg-white shadow-sm">
        <div className="container">
          <Link to="/" className="navbar-brand fw-bold text-uppercase">LeatherLux</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsMain" aria-controls="navbarsMain" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarsMain">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link to="/" className="nav-link link-dark link-underline-opacity-0">Home</Link></li>
              <li className="nav-item"><Link to="/collections" className="nav-link link-dark link-underline-opacity-0">Collections</Link></li>
              <li className="nav-item"><Link to="/about" className="nav-link link-dark link-underline-opacity-0">About</Link></li>
              <li className="nav-item"><Link to="/contact" className="nav-link link-dark link-underline-opacity-0">Contact</Link></li>
              <li className="nav-item"><Link to="/cart" className="nav-link link-dark link-underline-opacity-0 active">Cart</Link></li>
              <li className="nav-item"><Link to="/login" className="nav-link link-dark link-underline-opacity-0">Login</Link></li>
              <li className="nav-item"><Link to="/collections" className="btn btn-dark ms-lg-3">Shop Now</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="py-4">
        <div className="container">
          <h2 className="fw-bold m-0" data-aos="fade-right">Your Cart</h2>
          <div className="text-light small">Review your items and checkout</div>
        </div>
      </header>

      <section className="py-4 py-md-5 bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-8" data-aos="fade-up">
              <div className="table-responsive bg-white rounded-4 shadow-sm">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col" className="text-center">Size</th>
                      <th scope="col" className="text-center">Qty</th>
                      <th scope="col" className="text-end">Price</th>
                      <th scope="col" className="text-end">Total</th>
                      <th scope="col" className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-5 text-muted">Your cart is empty. <Link to="/collections">Browse products</Link></td>
                      </tr>
                    )}
                    {items.map(it => (
                      <tr key={it.id}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <div className="ratio ratio-1x1" style={{ width: 64 }}>
                              <img src={it.img} alt={it.name} className="rounded object-fit-cover" />
                            </div>
                            <div>
                              <div className="fw-semibold">{it.name}</div>
                              <div className="text-muted small">LeatherLux</div>
                            </div>
                          </div>
                        </td>
                        <td className="text-center">{it.size}</td>
                        <td className="text-center">
                          <div className="btn-group" role="group" aria-label="Quantity">
                            <button className="btn btn-outline-dark btn-sm" onClick={() => onUpdateQty(it.id, it.size, -1)}>-</button>
                            <span className="btn btn-light btn-sm disabled">{it.qty}</span>
                            <button className="btn btn-outline-dark btn-sm" onClick={() => onUpdateQty(it.id, it.size, 1)}>+</button>
                          </div>
                        </td>
                        <td className="text-end">{formatINR(it.price)}</td>
                        <td className="text-end">{formatINR(it.price * it.qty)}</td>
                        <td className="text-end">
                          <button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(it.id, it.size)}>Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-12 col-lg-4" data-aos="fade-left">
              <div className="p-4 bg-white rounded-4 shadow-sm">
                <h5 className="fw-semibold mb-3">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">GST ({Math.round(GST_RATE*100)}%)</span>
                  <span>{formatINR(gst)}</span>
                </div>
                <div className="border-top my-3"></div>
                <div className="d-flex justify-content-between fw-bold">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
                <Link to="/checkout" className={`btn btn-dark w-100 mt-3 ${items.length === 0 ? 'disabled' : ''}`}>Proceed to Checkout</Link>
                <div className="text-center mt-2">
                  <Link className="small" to="/collections">Continue shopping</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer pt-5 bg-dark text-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-4">
              <h5 className="fw-bold">LeatherLux</h5>
              <p className="text-secondary">Timeless leather essentials crafted with care and precision.</p>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="fw-semibold">Shop</h6>
              <ul className="list-unstyled text-secondary">
                <li><a className="link-light text-decoration-none" href="#">Bags</a></li>
                <li><a className="link-light text-decoration-none" href="#">Wallets</a></li>
                <li><a className="link-light text-decoration-none" href="#">Belts</a></li>
                <li><a className="link-light text-decoration-none" href="#">Accessories</a></li>
              </ul>
            </div>
            <div className="col-6 col-lg-3">
              <h6 className="fw-semibold">Company</h6>
              <ul className="list-unstyled text-secondary">
                <li><a className="link-light text-decoration-none" href="#">About</a></li>
                <li><a className="link-light text-decoration-none" href="#">Sustainability</a></li>
                <li><a className="link-light text-decoration-none" href="#">Careers</a></li>
                <li><a className="link-light text-decoration-none" href="#">Contact</a></li>
              </ul>
            </div>
            <div className="col-12 col-lg-3">
              <h6 className="fw-semibold">Newsletter</h6>
              <div className="input-group">
                <input type="email" className="form-control" placeholder="Email address" />
                <button className="btn btn-light" type="button">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-between align-items-center border-top border-secondary mt-4 py-3">
            <small className="text-secondary">© {new Date().getFullYear()} LeatherLux. All rights reserved.</small>
            <div className="d-flex gap-3">
              <a className="link-light text-decoration-none" href="#">Privacy</a>
              <a className="link-light text-decoration-none" href="#">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
