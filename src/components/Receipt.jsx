import React, { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

function formatINR(n) {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
  } catch {
    return `₹${Number(n).toLocaleString('en-IN')}`
  }
}

export default function Receipt() {
  const location = useLocation()
  const navigate = useNavigate()
  const order = location.state

  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' })
  }, [])

  if (!order) {
    return (
      <div className="container py-5">
        <h4>Missing order</h4>
        <p className="text-light">No receipt data found. Please place an order again.</p>
        <Link to="/collections" className="btn btn-dark">Continue Shopping</Link>
      </div>
    )
  }

  const { orderId, createdAt, items = [], totals = {}, payment, address = {} } = order
  const { subtotal = 0, gst = 0, total = 0, gstRate = 0.18 } = totals

  const handlePrint = () => window.print()

  return (
    <div>
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #receipt-print, #receipt-print * { visibility: visible !important; }
          #receipt-print { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>

      <nav className="navbar navbar-expand-lg navbar-light sticky-top bg-white shadow-sm d-print-none">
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
              <li className="nav-item"><Link to="/cart" className="nav-link link-dark link-underline-opacity-0">Cart</Link></li>
              <li className="nav-item"><Link to="/login" className="nav-link link-dark link-underline-opacity-0">Login</Link></li>
              <li className="nav-item"><Link to="/collections" className="btn btn-dark ms-lg-3">Shop Now</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="py-4 bg-light d-print-none">
        <div className="container">
          <h2 className="fw-bold m-0" data-aos="fade-right">Order Receipt</h2>
          <div className="text-dark small">Thank you for your purchase</div>
        </div>
      </header>

      <section className="py-4 py-md-5">
        <div className="container">
          <div id="receipt-print" className="bg-white border rounded-4 p-3 p-md-4">
            <div className="d-flex flex-wrap justify-content-between align-items-start">
              <div>
                <h4 className="fw-bold m-0 text-dark">LeatherLux</h4>
                <div className="text-dark">Premium Leather Goods</div>
              </div>
              <div className="text-end text-dark">
                <div><strong>Order ID:</strong> {orderId}</div>
                <div><strong>Date:</strong> {new Date(createdAt).toLocaleString()}</div>
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-md-6">
                <h6 className="fw-semibold text-dark">Billing & Delivery Address</h6>
                <div className="small text-dark">
                  <div>{address.name}</div>
                  <div>{address.address}</div>
                  <div>{address.city}, {address.state} - {address.pin}</div>
                  <div>Phone: {address.phone}</div>
                </div>
              </div>
              <div className="col-md-6">
                <h6 className="fw-semibold text-dark">Payment</h6>
                <div className="small text-dark">Payment Type: {payment}</div>
                <div className="small text-dark">GST Rate: {Math.round((totals.gstRate||0)*100)}%</div>
              </div>
            </div>

            <div className="table-responsive mt-4">
              <table className="table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th className="text-center">Size</th>
                    <th className="text-center">Qty</th>
                    <th className="text-end">Unit Price</th>
                    <th className="text-end">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={`${it.id}-${it.size}`}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <div className="ratio ratio-1x1" style={{ width: 48 }}>
                            <img src={it.img} alt={it.name} className="rounded object-fit-cover" />
                          </div>
                          <div>
                            <div className="fw-semibold">{it.name}</div>
                            <div className="text-muted small">LeatherLux</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-center">{it.size}</td>
                      <td className="text-center">{it.qty}</td>
                      <td className="text-end">{formatINR(it.price)}</td>
                      <td className="text-end">{formatINR(it.price * it.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-end mt-3 text-dark">
              <div style={{ minWidth: 280 }}>
                <div className="d-flex justify-content-between">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>GST</span>
                  <span>{formatINR(gst)}</span>
                </div>
                <div className="border-top my-2"></div>
                <div className="d-flex justify-content-between fw-bold text-dark">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex gap-3 justify-content-end mt-3 d-print-none">
            <button className="btn btn-outline-dark text-light" onClick={handlePrint}>Print Receipt</button>
            <Link to="/collections" className="btn btn-dark">Continue Shopping</Link>
          </div>
        </div>
      </section>

      <footer className="footer pt-5 bg-dark text-light d-print-none">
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
