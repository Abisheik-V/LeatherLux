import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

const GST_RATE = 0.18

function formatINR(n) {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
  } catch {
    return `₹${Number(n).toLocaleString('en-IN')}`
  }
}

export default function Checkout({ items = [] }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [addr, setAddr] = useState({ name: '', phone: '', address: '', city: '', state: '', pin: '' })
  const [payment, setPayment] = useState('COD')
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
              <li className="nav-item"><Link to="/cart" className="nav-link link-dark link-underline-opacity-0">Cart</Link></li>
              <li className="nav-item"><Link to="/login" className="nav-link link-dark link-underline-opacity-0">Login</Link></li>
              <li className="nav-item"><Link to="/collections" className="btn btn-dark ms-lg-3">Shop Now</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="py-4 bg-light">
        <div className="container">
          <h2 className="fw-bold m-0" data-aos="fade-right">Checkout</h2>
          <div className="text-light small">Complete your purchase in a few simple steps</div>
        </div>
      </header>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-8">
              <div className="mb-3" data-aos="fade-up">
                <div className={`p-3 p-md-4 rounded-4 border ${step === 1 ? 'border-dark' : 'border-secondary-subtle'}`}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="fw-semibold">1. Delivery Address</div>
                    {step > 1 && <button className="btn btn-sm btn-outline-dark" onClick={() => setStep(1)}>Change</button>}
                  </div>
                  <div className="mt-3">
                    <form className="row g-3" onSubmit={(e)=>e.preventDefault()}>
                      <div className="col-md-6">
                        <label className="form-label">Full name</label>
                        <input className="form-control" placeholder="Name" required value={addr.name} onChange={(e)=>setAddr({ ...addr, name: e.target.value })} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Phone</label>
                        <input className="form-control" placeholder="10-digit mobile" required value={addr.phone} onChange={(e)=>setAddr({ ...addr, phone: e.target.value })} />
                      </div>
                      <div className="col-12">
                        <label className="form-label">Address</label>
                        <input className="form-control" placeholder="House no., Street, Area" required value={addr.address} onChange={(e)=>setAddr({ ...addr, address: e.target.value })} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">City</label>
                        <input className="form-control" placeholder="City" required value={addr.city} onChange={(e)=>setAddr({ ...addr, city: e.target.value })} />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">State</label>
                        <input className="form-control" placeholder="State" required value={addr.state} onChange={(e)=>setAddr({ ...addr, state: e.target.value })} />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">PIN</label>
                        <input className="form-control" placeholder="6-digit PIN" required value={addr.pin} onChange={(e)=>setAddr({ ...addr, pin: e.target.value })} />
                      </div>
                      <div className="col-12 d-flex justify-content-end">
                        <button type="button" className="btn btn-dark" onClick={() => setStep(2)}>Deliver to this address</button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              <div className="mb-3" data-aos="fade-up" data-aos-delay="50">
                <div className={`p-3 p-md-4 rounded-4 border ${step === 2 ? 'border-dark' : 'border-secondary-subtle'}`}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="fw-semibold">2. Order Summary</div>
                    {step > 2 && <button className="btn btn-sm btn-outline-dark" onClick={() => setStep(2)}>Change</button>}
                  </div>
                  <div className="mt-3">
                    {items.length === 0 ? (
                      <div className="text-muted">No items. <Link to="/collections">Add products</Link></div>
                    ) : (
                      <div className="list-group list-group-flush">
                        {items.map((it) => (
                          <div key={`${it.id}-${it.size}`} className="list-group-item px-0">
                            <div className="d-flex align-items-center gap-3">
                              <div className="ratio ratio-1x1" style={{ width: 64 }}>
                                <img src={it.img} alt={it.name} className="rounded object-fit-cover" />
                              </div>
                              <div className="flex-grow-1">
                                <div className="fw-semibold">{it.name}</div>
                                <div className="text-muted small">Size: {it.size} • Qty: {it.qty}</div>
                              </div>
                              <div className="fw-semibold">{formatINR(it.price * it.qty)}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="d-flex justify-content-end mt-3">
                      <button type="button" className="btn btn-dark" disabled={items.length === 0} onClick={() => setStep(3)}>Continue</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3" data-aos="fade-up" data-aos-delay="100">
                <div className={`p-3 p-md-4 rounded-4 border ${step === 3 ? 'border-dark' : 'border-secondary-subtle'}`}>
                  <div className="fw-semibold">3. Payment Options</div>
                  <div className="mt-3 row g-3">
                    <div className="col-md-6">
                      <div className="p-3 border rounded-4 h-100">
                        <div className="form-check">
                          <input className="form-check-input" type="radio" name="pay" id="cod" checked={payment==='COD'} onChange={()=>setPayment('COD')} />
                          <label className="form-check-label" htmlFor="cod">Cash on Delivery</label>
                        </div>
                        <div className="small text-muted mt-2">Pay with cash when your order is delivered.</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 border rounded-4 h-100">
                        <div className="form-check">
                          <input className="form-check-input" type="radio" name="pay" id="upi" checked={payment==='UPI'} onChange={()=>setPayment('UPI')} />
                          <label className="form-check-label" htmlFor="upi">UPI</label>
                        </div>
                        <div className="small text-muted mt-2">Pay using any UPI app (GPay, PhonePe, BHIM).</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 border rounded-4 h-100">
                        <div className="form-check">
                          <input className="form-check-input" type="radio" name="pay" id="card" checked={payment==='CARD'} onChange={()=>setPayment('CARD')} />
                          <label className="form-check-label" htmlFor="card">Credit/Debit Card</label>
                        </div>
                        <div className="row g-2 mt-2">
                          <div className="col-12"><input className="form-control" placeholder="Card number" /></div>
                          <div className="col-6"><input className="form-control" placeholder="MM/YY" /></div>
                          <div className="col-6"><input className="form-control" placeholder="CVV" /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end mt-3">
                    <button
                      type="button"
                      className="btn btn-dark"
                      disabled={items.length === 0}
                      onClick={() => {
                        const orderId = `LUX${Date.now()}`
                        const order = {
                          orderId,
                          createdAt: new Date().toISOString(),
                          items,
                          totals: { subtotal, gst, total, gstRate: GST_RATE },
                          payment,
                          address: addr,
                        }
                        navigate('/receipt', { state: order })
                      }}
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-4" data-aos="fade-left">
              <div className="p-4 bg-light rounded-4">
                <h6 className="fw-semibold">Price Details</h6>
                <div className="d-flex justify-content-between mt-3">
                  <span className="text-muted">Price ({items.reduce((a,b)=>a + b.qty, 0)} items)</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">GST</span>
                  <span>{formatINR(gst)}</span>
                </div>
                <div className="border-top my-3"></div>
                <div className="d-flex justify-content-between fw-bold">
                  <span>Total Amount</span>
                  <span>{formatINR(total)}</span>
                </div>
                <div className="small text-success mt-2">You save on bundled pricing</div>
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
