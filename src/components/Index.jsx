import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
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

export default function Index({ onAddToCart = () => {} }) {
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
              <li className="nav-item"><Link to="/login" className="nav-link link-dark link-underline-opacity-0">Login</Link></li>
              <li className="nav-item"><Link to="/collections" className="btn btn-dark ms-lg-3">Shop Now</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <header id="home" className="hero position-relative overflow-hidden">
        <div className="container">
          <div className="row align-items-center py-5">
            <div className="col-lg-7" data-aos="fade-right">
              <h1 className="display-4 fw-bold">Handcrafted Leather Goods</h1>
              <p className="lead text-light mt-3">Premium, durable, and timeless pieces designed for everyday elegance.</p>
              <div className="d-flex gap-3 mt-4">
                <a href="#collections" className="btn btn-dark btn-lg">Explore Collection</a>
                <a href="#about" className="btn btn-outline-dark btn-lg">Learn More</a>
              </div>
            </div>
            <div className="col-lg-5 text-center text-lg-end" data-aos="fade-left">
              <div className="hero-product-thumb d-inline-block">
                <img src="https://www.syraahworld.com/cdn/shop/files/DALL_E_2024-11-03_01.22.47_-_A_professional_high-resolution_image_of_a_leather_manufacturing_worker_crafting_a_leather_bag_in_a_workshop_for_a_website_banner._The_worker_is_caref.webp?v=1730577439&width=3840" alt="Leather products" className="img-fluid rounded-4 shadow hero-thumb-img" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="collections" className="py-5 bg-light">
        <div className="container">
          <div className="d-flex align-items-end justify-content-between mb-4">
            <div>
              <h2 className="fw-bold mb-0">Featured Products</h2>
              <small className="text-light">Crafted from full‑grain leather</small>
            </div>
            <Link to="/collections" className="btn btn-outline-dark">View all</Link>
          </div>

          <div className="row g-4">
            {(() => {
              const images = [
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb5FjIoPVfsCjIBkKCIGPzU2_NYJmPKfvQTg&s',
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoJaxPDE93QLayQvSJEmo4ko5CNw2bTUYafNZASxgi0-_5vZTZVssuph28AfxqOd1k-ew&usqp=CAU',
                'https://www.montexoo.in/cdn/shop/products/LeatherBackpackTravelBagForMen_s_5_1445x.jpg?v=1713772586',
              ]
              return [1,2,3].map((i, idx) => {
                const price = (199 + i) * 100
                const mrp = Math.round(price * 1.25)
                const off = Math.round((1 - price / mrp) * 100)
                const img = images[idx]
                const name = `Heritage Leather Bag ${i}`
                return (
                  <div className="col-12 col-sm-6 col-lg-4" key={i} data-aos="fade-up" data-aos-delay={i*50}>
                    <div className="m-card h-100">
                      <div className="m-img">
                        <img src={img} alt={name} className="object-fit-cover" />
                        <button className="m-wish btn btn-light btn-sm" type="button" aria-label="Wishlist">❤</button>
                      </div>
                      <div className="m-info">
                        <div className="m-brand">LeatherLux</div>
                        <div className="m-name">{name}</div>
                        <div className="m-price">
                          <span className="m-now">{formatINR(price)}</span>
                          <span className="m-old">{formatINR(mrp)}</span>
                          <span className="m-off">{off}% OFF</span>
                        </div>
                      </div>
                      <div className="m-hover">
                        <button
                          className="btn btn-dark flex-grow-1"
                          onClick={() => onAddToCart({ id: 1000 + i, name, price, size: 'Std', qty: 1, img })}
                        >
                          Add to Cart
                        </button>
                        <Link to="/collections" className="btn btn-outline-dark">Shop</Link>
                      </div>
                    </div>
                  </div>
                )
              })
            })()}
          </div>
        </div>
      </section>

      <section id="about" className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="zoom-in">
              <img src="https://elegantemirates.ae/wp-content/uploads/2023/10/Handcrafted-Leather-Goods-in-the-UAE.jpg" alt="Craftsmanship" className="img-fluid rounded-4 shadow" />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <h2 className="fw-bold">Crafted to Last</h2>
              <p className="text-light">Every stitch tells a story. We source ethically, cut precisely, and finish by hand to create goods that age beautifully.</p>
              <div className="row g-3">
                <div className="col-6">
                  <div className="p-3 border rounded-3 h-100 text-center">
                    <div className="fs-4 fw-bold">Full‑grain</div>
                    <div className="text-light small">Premium hides</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 border rounded-3 h-100 text-center">
                    <div className="fs-4 fw-bold">Lifetime</div>
                    <div className="text-light small">Stitch warranty</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="footer pt-5 bg-dark text-light">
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

