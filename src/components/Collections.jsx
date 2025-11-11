import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export default function Collections({ onAddToCart = () => {} }) {
  const [sizeById, setSizeById] = useState({})
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    AOS.init({ once: true, duration: 100, easing: 'ease-out-cubic' })
  }, [])

  const categories = ['All', 'Bags', 'Wallets', 'Belts', 'Accessories', 'Backpacks', 'Briefcases']

  const productNames = {
    Bags: ['Cognac Tote', 'Heritage Satchel', 'City Messenger', 'Everyday Carry', 'Weekender Duffel', 'Mini Crossbody', 'Classic Shoulder', 'Structured Tote'],
    Wallets: ['Heritage Wallet', 'Slim Cardholder', 'Bi-fold Wallet', 'Zip Wallet', 'Travel Wallet', 'Coin Pouch', 'Passport Holder', 'Tri-fold Wallet'],
    Belts: ['Classic Belt', 'Dress Belt', 'Casual Belt', 'Vintage Brass Belt', 'Reversible Belt', 'Stitched Edge Belt', 'Ranger Belt', 'Minimal Buckle Belt'],
    Accessories: ['Key Fob', 'Watch Strap', 'Cord Organizer', 'Glasses Case', 'Notebook Cover', 'Pen Sleeve', 'Luggage Tag', 'AirTag Holder'],
    Backpacks: ['Minimal Backpack', 'Rolltop Pack', 'Day Pack', 'Heritage Rucksack', 'Urban Commuter', 'Slim Laptop Pack', 'Travel Backpack', 'Compact Pack'],
    Briefcases: ['Executive Brief', 'Slim Brief', 'Classic Attache', 'Modern Messenger', 'Laptop Brief', 'Organizer Brief', 'Soft Brief', 'Hard Panel Brief']
  }

  const curatedImgs = {
    Bags: [
      'https://m.media-amazon.com/images/I/710-6xeKTcL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/71OlNvqqZCL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/91iZGaSnsPL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81Cs5GrsoqL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81RtwUjQiFL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/819yREAmanL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81Krjb97gFL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/61JaY6+ldfL._AC_UY218_.jpg'
    ],
    Wallets: [
      'https://m.media-amazon.com/images/I/61-c7Si1eQL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/91nomXcCMvL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/91W-+EINE4L._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/611N1I7f-FL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71s3qFUnZWL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71SYvtX2YmL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71uqjBxgQrL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/91ljchuRvcL._AC_UL320_.jpg'
    ],
    Belts: [
      'https://m.media-amazon.com/images/I/71aplh5AFZL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/61aRAdQk9wL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71tx7jGJjuL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/51Z9zMP9zeL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71vCqpjeJaL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/61Atth6s3JL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71EX+4iMUGL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/61WefssrG3L._AC_UL320_.jpg'
    ],
    Accessories: [
      'https://m.media-amazon.com/images/I/61Szh9WJMGL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71zksSlyAkL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/51Ix4JjJpBL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/410LP-FhCBL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/51CkHSv+JYL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/71c5PGIIvXL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/7161sli7z9L._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/51RujpR3YuL._AC_UL320_.jpg'
    ],
    Backpacks: [
      'https://m.media-amazon.com/images/I/81bCO5ECK3L._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/715ixGc6DZL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/718jDKSRfpL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/811eIZQY26L._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81xoOAcC-CL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/41mBUVpT5EL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/61TbehQvFyL._AC_UL320_.jpg',
      'https://m.media-amazon.com/images/I/81Bdhfm7UuL._AC_UL320_.jpg'
    ],
    Briefcases: [
      'https://m.media-amazon.com/images/I/81LzvUSCjjL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81i1+bV5DeL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81o3x64+dqL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/81hAGI+3ygL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/71DD+dc4AyL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/71SrUMj9YHL._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/61IFUa--P7L._AC_UY218_.jpg',
      'https://m.media-amazon.com/images/I/71DIESJQaZL._AC_UY218_.jpg'
    ]
  }

  const sizesByCategory = {
    Bags: ['S', 'M', 'L'],
    Wallets: ['Std'],
    Belts: ['30', '32', '34', '36'],
    Accessories: ['Std'],
    Backpacks: ['Std'],
    Briefcases: ['Std']
  }

  const basePrice = { Bags: 4999, Wallets: 1299, Belts: 1999, Accessories: 899, Backpacks: 7499, Briefcases: 9999 }

  let idCounter = 1
  const products = Object.entries(productNames).flatMap(([category, names]) =>
    names.map((name, idx) => ({
      id: idCounter++,
      name,
      category,
      price: basePrice[category] + idx * 250,
      img: curatedImgs[category][idx % curatedImgs[category].length],
      sizes: sizesByCategory[category]
    }))
  )

  const filtered = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory)

  const handleSizeChange = (id, value) => setSizeById((s) => ({ ...s, [id]: value }))

  const handleAdd = (p) => {
    const chosenSize = sizeById[p.id] || p.sizes[0]
    onAddToCart({ ...p, size: chosenSize, qty: 1 })
  }

  return (
    <div>
      {/* Navbar (same as home) */}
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

      {/* Header */}
      <header className="py-4">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div>
              <h2 className="fw-bold m-0" data-aos="fade-right">Collections</h2>
              <div className="text-light small">Explore categories and curated pieces</div>
            </div>
            <div className="d-flex flex-wrap gap-2" data-aos="fade-left">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedCategory(c)}
                  className={`btn btn-sm text-light ${selectedCategory === c ? 'btn-dark' : 'btn-outline-dark'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Product grid */}
      <section className="py-4 py-md-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {filtered.map((p, idx) => {
              const mrp = Math.round(p.price * 1.25)
              const off = Math.round((1 - p.price / mrp) * 100)
              const chosen = sizeById[p.id] || p.sizes[0]
              return (
                <div key={p.id} className="col-12 col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay={idx * 50}>
                  <div className="m-card h-100">
                    <div className="m-img fit-contain">
                      <img src={p.img} alt={p.name} className="object-fit-cover" />
                      <button className="m-wish btn btn-light btn-sm" type="button" aria-label="Wishlist">❤</button>
                    </div>
                    <div className="m-info">
                      <div className="m-brand">LeatherLux</div>
                      <div className="m-name">{p.name}</div>
                      <div className="m-price">
                        <span className="m-now">{formatINR(p.price)}</span>
                        <span className="m-old">{formatINR(mrp)}</span>
                        <span className="m-off">{off}% OFF</span>
                      </div>
                      <div className="m-sizes">
                        <label className="small text-muted me-2">Size</label>
                        <select className="form-select form-select-sm w-auto d-inline-flex" value={chosen} onChange={(e) => handleSizeChange(p.id, e.target.value)}>
                          {p.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="m-hover">
                      <button className="btn btn-dark flex-grow-1" onClick={() => handleAdd(p)}>Add to Cart</button>
                      <Link to={`/product/${p.id}`} className="btn btn-outline-dark">Details</Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer (same as home) */}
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
