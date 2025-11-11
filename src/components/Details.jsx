import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'aos/dist/aos.css'
import AOS from 'aos'

const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export default function Details({ onAddToCart = () => {} }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    AOS.init({ once: true, duration: 300, easing: 'ease-out-cubic' })
  }, [])

  const categories = ['Bags', 'Wallets', 'Belts', 'Accessories', 'Backpacks', 'Briefcases']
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

  const allProducts = useMemo(() => {
    let idCounter = 1
    return Object.entries(productNames).flatMap(([category, names]) =>
      names.map((name, idx) => ({
        id: idCounter++,
        name,
        category,
        price: basePrice[category] + idx * 250,
        img: curatedImgs[category][idx % curatedImgs[category].length],
        sizes: sizesByCategory[category]
      }))
    )
  }, [])

  const product = useMemo(() => allProducts.find(p => String(p.id) === String(id)), [allProducts, id])

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0])
    }
  }, [product])

  if (!product) {
    return (
      <div className="min-vh-100 d-flex flex-column">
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

        <div className="container flex-grow-1 d-flex align-items-center justify-content-center py-5">
          <div className="text-center">
            <h2 className="fw-bold">Product not found</h2>
            <p className="text-light">The item you are looking for doesn't exist.</p>
            <button className="btn btn-dark" onClick={() => navigate(-1)}>Go Back</button>
          </div>
        </div>

        <footer className="footer pt-5 bg-dark text-light mt-auto">
          <div className="container">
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

  const mrp = Math.round(product.price * 1.25)
  const off = Math.round((1 - product.price / mrp) * 100)

  const addNow = () => {
    onAddToCart({ ...product, size, qty })
  }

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

      <section className="py-4">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-6" data-aos="fade-right">
              <div className="ratio ratio-1x1 bg-light rounded overflow-hidden">
                <img src={product.img} alt={product.name} className="object-fit-cover" />
              </div>
            </div>
            <div className="col-12 col-lg-6" data-aos="fade-left">
              <div className="small text-uppercase text-light">{product.category}</div>
              <h2 className="fw-bold mt-1">{product.name}</h2>
              <div className="d-flex align-items-baseline gap-3 mt-2">
                <span className="h4 m-0">{formatINR(product.price)}</span>
                <span className="text-decoration-line-through text-light">{formatINR(mrp)}</span>
                <span className="badge bg-success">{off}% OFF</span>
              </div>

              <div className="mt-4">
                <label className="small text-light me-2">Size</label>
                <select className="form-select w-auto d-inline-flex" value={size} onChange={(e) => setSize(e.target.value)}>
                  {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="mt-3 d-flex align-items-center gap-2">
                <label className="small text-light me-2">Qty</label>
                <div className="input-group" style={{ maxWidth: 140 }}>
                  <button className="btn btn-outline-dark text-light" type="button" onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
                  <input type="number" className="form-control text-center" value={qty} min={1} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} />
                  <button className="btn btn-outline-dark text-light" type="button" onClick={() => setQty(q => q + 1)}>+</button>
                </div>
              </div>

              <div className="d-flex gap-3 mt-4">
                <button className="btn btn-dark" onClick={addNow}>Add to Cart</button>
                <button className="btn btn-outline-dark text-light" onClick={() => navigate('/collections')}>Back to Collections</button>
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
                {categories.slice(0,4).map(c => (
                  <li key={c}><a className="link-light text-decoration-none" href="#">{c}</a></li>
                ))}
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
