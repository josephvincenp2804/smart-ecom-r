import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  const nav = {
    wrapper:  { background: '#fff', borderBottom: '1px solid #eee', padding: '0 24px', display: 'flex', alignItems: 'center', height: 56, position: 'sticky', top: 0, zIndex: 100 },
    logo:     { fontWeight: 700, fontSize: 18, cursor: 'pointer', letterSpacing: '-0.5px' },
    links:    { display: 'flex', gap: 24, marginLeft: 32, alignItems: 'center' },
    link:     { fontSize: 14, color: '#555', cursor: 'pointer' },
    active:   { fontSize: 14, color: '#111', fontWeight: 600, cursor: 'pointer' },
    right:    { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 },
    cartBtn:  { position: 'relative', background: '#111', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 },
    badge:    { background: '#e44', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 },
  };

  return (
    <div style={nav.wrapper}>
      <span style={nav.logo} onClick={() => navigate('/')}>🛒 SmartEcom</span>
      <div style={nav.links}>
        <span style={location.pathname === '/' ? nav.active : nav.link} onClick={() => navigate('/')}>Products</span>
        <span style={location.pathname === '/cart' ? nav.active : nav.link} onClick={() => navigate('/cart')}>Cart</span>
      </div>
      <div style={nav.right}>
        <button style={nav.cartBtn} onClick={() => navigate('/cart')}>
          🛍 Cart
          {totalItems > 0 && <span style={nav.badge}>{totalItems}</span>}
        </button>
      </div>
    </div>
  );
}
