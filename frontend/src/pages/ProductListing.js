import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';

const PRODUCTS = [
  { id: 1,  name: 'Wireless Headphones',    price: 1999,  icon: '🎧', category: 'Electronics', rating: 4.5, reviews: 128, badge: 'Best Seller' },
  { id: 2,  name: 'USB-C Hub 7-in-1',       price: 799,   icon: '🔌', category: 'Electronics', rating: 4.2, reviews: 85,  badge: '' },
  { id: 3,  name: 'Mechanical Keyboard',     price: 2499,  icon: '⌨️', category: 'Electronics', rating: 4.7, reviews: 210, badge: 'Top Rated' },
  { id: 4,  name: 'Laptop Stand',            price: 1299,  icon: '💻', category: 'Accessories', rating: 4.3, reviews: 67,  badge: '' },
  { id: 5,  name: 'Wireless Mouse',          price: 649,   icon: '🖱️', category: 'Electronics', rating: 4.1, reviews: 93,  badge: '' },
  { id: 6,  name: 'Phone Stand',             price: 299,   icon: '📱', category: 'Accessories', rating: 3.9, reviews: 44,  badge: 'New' },
  { id: 7,  name: 'Noise Cancel Earbuds',    price: 3499,  icon: '🎵', category: 'Electronics', rating: 4.8, reviews: 305, badge: 'New' },
  { id: 8,  name: 'Desk Organizer',          price: 499,   icon: '🗂️', category: 'Accessories', rating: 4.0, reviews: 38,  badge: '' },
  { id: 9,  name: 'Smart Watch',             price: 4999,  icon: '⌚', category: 'Wearables',   rating: 4.6, reviews: 189, badge: 'Best Seller' },
  { id: 10, name: 'Fitness Band',            price: 1799,  icon: '💪', category: 'Wearables',   rating: 4.4, reviews: 112, badge: '' },
  { id: 11, name: 'Portable Charger 20000',  price: 1499,  icon: '🔋', category: 'Accessories', rating: 4.3, reviews: 76,  badge: '' },
  { id: 12, name: 'Webcam HD 1080p',         price: 2199,  icon: '📷', category: 'Electronics', rating: 4.5, reviews: 143, badge: '' },
];

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Wearables'];

function Stars({ rating }) {
  return (
    <span style={{ fontSize: 12, color: '#f5a623' }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: '#888', marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

export default function ProductListing() {
  const [category, setCategory] = useState('All');
  const [search, setSearch]     = useState('');
  const [sort, setSort]         = useState('default');
  const [added, setAdded]       = useState({});
  const { addToCart, totalItems } = useCart();
  const navigate = useNavigate();

  let products = PRODUCTS
    .filter(p => category === 'All' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  if (sort === 'low')     products = [...products].sort((a, b) => a.price - b.price);
  if (sort === 'high')    products = [...products].sort((a, b) => b.price - a.price);
  if (sort === 'rating')  products = [...products].sort((a, b) => b.rating - a.rating);

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(prev => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAdded(prev => ({ ...prev, [p.id]: false })), 1200);
  };

  const s = {
    page:       { minHeight: '100vh', background: '#f5f5f5', padding: '24px 16px' },
    wrap:       { maxWidth: 1000, margin: '0 auto' },
    topRow:     { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' },
    searchBox:  { flex: 1, minWidth: 200, height: 38, border: '1px solid #ddd', borderRadius: 8, padding: '0 12px', background: '#fff', outline: 'none' },
    select:     { height: 38, border: '1px solid #ddd', borderRadius: 8, padding: '0 10px', background: '#fff', outline: 'none' },
    catRow:     { display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' },
    catBtn:     { padding: '6px 16px', borderRadius: 20, border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 13 },
    catBtnSel:  { padding: '6px 16px', borderRadius: 20, border: '1px solid #111', background: '#111', color: '#fff', cursor: 'pointer', fontSize: 13 },
    grid:       { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 },
    card:       { background: '#fff', borderRadius: 12, border: '1px solid #eee', padding: 16, display: 'flex', flexDirection: 'column', gap: 8 },
    iconBox:    { background: '#f5f5f5', borderRadius: 10, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44 },
    badge:      { display: 'inline-block', fontSize: 11, padding: '2px 8px', borderRadius: 20, background: '#fff3cd', color: '#856404', fontWeight: 500 },
    name:       { fontWeight: 600, fontSize: 14, lineHeight: 1.4 },
    price:      { fontSize: 16, fontWeight: 700 },
    addBtn:     { width: '100%', height: 38, background: '#111', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500, marginTop: 4 },
    addedBtn:   { width: '100%', height: 38, background: '#2a9', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500, marginTop: 4 },
    count:      { fontSize: 13, color: '#888' },
  };

  return (
    <div style={s.page}>
      <div style={s.wrap}>

        {/* Search + Sort */}
        <div style={s.topRow}>
          <input style={s.searchBox} placeholder="🔍  Search products..." value={search} onChange={e => setSearch(e.target.value)} />
          <select style={s.select} value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          {totalItems > 0 && (
            <button style={{ ...s.addBtn, width: 'auto', padding: '0 16px' }} onClick={() => navigate('/cart')}>
              View Cart ({totalItems})
            </button>
          )}
        </div>

        {/* Category filters */}
        <div style={s.catRow}>
          {CATEGORIES.map(c => (
            <button key={c} style={category === c ? s.catBtnSel : s.catBtn} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        <p style={s.count}>{products.length} products</p>

        {/* Product Grid */}
        <div style={{ ...s.grid, marginTop: 12 }}>
          {products.map(p => (
            <div key={p.id} style={s.card}>
              <div style={s.iconBox}>{p.icon}</div>
              {p.badge && <span style={s.badge}>{p.badge}</span>}
              <div style={s.name}>{p.name}</div>
              <Stars rating={p.rating} />
              <span style={{ fontSize: 12, color: '#aaa' }}>{p.reviews} reviews</span>
              <div style={s.price}>₹{p.price.toLocaleString('en-IN')}</div>
              <button
                style={added[p.id] ? s.addedBtn : s.addBtn}
                onClick={() => handleAdd(p)}
              >
                {added[p.id] ? '✓ Added!' : '+ Add to Cart'}
              </button>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#aaa' }}>
            <div style={{ fontSize: 40 }}>🔍</div>
            <p style={{ marginTop: 12 }}>No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}
