import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

export default function Login() {
  const [mode, setMode] = useState('login')
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' })
  }, [])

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
              <li className="nav-item"><Link to="/login" className="nav-link link-dark link-underline-opacity-0 active">Login</Link></li>
              <li className="nav-item"><Link to="/collections" className="btn btn-dark ms-lg-3">Shop Now</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="py-4 bg-light">
        <div className="container">
          <h2 className="fw-bold m-0" data-aos="fade-right">{mode === 'login' ? 'Login' : 'Create Account'}</h2>
          <div className="text-dark small">Access your account or sign up to continue</div>
        </div>
      </header>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6" data-aos="zoom-in">
              <div className="p-4 p-md-5 bg-white rounded-4 shadow-sm text-dark">
                <div className="btn-group w-100 mb-4" role="group" aria-label="Auth mode">
                  <button className={`btn ${mode==='login' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={()=>setMode('login')}>Login</button>
                  <button className={`btn ${mode==='signup' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={()=>setMode('signup')}>Sign Up</button>
                </div>

                {mode === 'login' ? (
                  <form onSubmit={(e)=>e.preventDefault()} className="row g-3">
                    <div className="col-12">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" placeholder="you@example.com" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Password</label>
                      <input type="password" className="form-control" placeholder="••••••••" required />
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="remember" />
                        <label className="form-check-label" htmlFor="remember">Remember me</label>
                      </div>
                      <a href="#" className="small">Forgot password?</a>
                    </div>
                    <button className="btn btn-dark w-100" type="submit">Login</button>
                    <div className="text-center small text-muted">New to LeatherLux? <button type="button" className="btn btn-link p-0 align-baseline" onClick={()=>setMode('signup')}>Create an account</button></div>
                  </form>
                ) : (
                  <form onSubmit={(e)=>e.preventDefault()} className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">First name</label>
                      <input className="form-control" placeholder="First name" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Last name</label>
                      <input className="form-control" placeholder="Last name" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" placeholder="you@example.com" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Password</label>
                      <input type="password" className="form-control" placeholder="Create password" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Confirm password</label>
                      <input type="password" className="form-control" placeholder="Confirm password" required />
                    </div>
                    <div className="col-12">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="terms" required />
                        <label className="form-check-label" htmlFor="terms">I agree to the Terms & Privacy</label>
                      </div>
                    </div>
                    <button className="btn btn-dark w-100" type="submit">Create Account</button>
                    <div className="text-center small text-muted">Already have an account? <button type="button" className="btn btn-link p-0 align-baseline" onClick={()=>setMode('login')}>Login</button></div>
                  </form>
                )}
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

