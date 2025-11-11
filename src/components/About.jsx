import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

export default function About() {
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
              <li className="nav-item"><Link to="/about" className="nav-link link-dark link-underline-opacity-0 active">About</Link></li>
              <li className="nav-item"><Link to="/contact" className="nav-link link-dark link-underline-opacity-0">Contact</Link></li>
              <li className="nav-item"><Link to="/cart" className="nav-link link-dark link-underline-opacity-0">Cart</Link></li>
              <li className="nav-item"><Link to="/login" className="nav-link link-dark link-underline-opacity-0">Login</Link></li>
              <li className="nav-item"><Link to="/collections" className="btn btn-dark ms-lg-3">Shop Now</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6" data-aos="fade-right">
              <h1 className="fw-bold mb-3">Our Story</h1>
              <p className="text-dark">LeatherLux crafts timeless leather goods using traditional techniques and ethically sourced full‑grain hides. Each piece is designed to age beautifully and last a lifetime.</p>
              <div className="d-flex gap-3 mt-3">
                <Link to="/collections" className="btn btn-dark">Explore Collections</Link>
                <a href="#mission" className="btn btn-outline-dark">Our Mission</a>
              </div>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <img className="img-fluid rounded-4 shadow" src="https://www.syraahworld.com/cdn/shop/files/DALL_E_2024-11-07_00.16.03_-_A_high-quality_banner_image_showcasing_the_elegance_and_craftsmanship_of_a_luxury_leather_goods_brand._The_scene_features_an_artisan_workshop_with_sof.webp?v=1730918815&width=3840" alt="Leather craftsmanship" />
            </div>
          </div>
        </div>
      </header>

      <section id="mission" className="py-5">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="50">
              <div className="p-4 border rounded-4 h-100">
                <div className="fw-bold fs-4">Craftsmanship</div>
                <p className="text-light mb-0">Hand‑cut, hand‑stitched, and carefully finished by artisans with decades of experience.</p>
              </div>
            </div>
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="100">
              <div className="p-4 border rounded-4 h-100">
                <div className="fw-bold fs-4">Sustainability</div>
                <p className="text-light mb-0">We use responsibly sourced materials and small‑batch production to minimize waste.</p>
              </div>
            </div>
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="150">
              <div className="p-4 border rounded-4 h-100">
                <div className="fw-bold fs-4">Longevity</div>
                <p className="text-light mb-0">Full‑grain leather and brass hardware ensure durability with a lifetime stitch warranty.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2" data-aos="fade-left">
              <img className="img-fluid rounded-4 shadow" src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop" alt="Workshop" />
            </div>
            <div className="col-lg-6" data-aos="fade-right">
              <h2 className="fw-bold">Materials That Matter</h2>
              <p className="text-dark">We select premium full‑grain hides, vegetable‑tanned for a rich patina over time. Hardware is solid brass, and threads are bonded for strength.</p>
              <ul className="text-dark m-0">
                <li>Premium full‑grain leather</li>
                <li>Solid brass hardware</li>
                <li>Responsibly sourced materials</li>
              </ul>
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
