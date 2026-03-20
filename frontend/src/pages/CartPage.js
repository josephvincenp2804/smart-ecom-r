import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function CartPage() {
  const { cart, changeQty, removeItem } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const delivery = subtotal > 5000 ? 0 : 99;
  const total    = subtotal + delivery;

  const s = {
    page:      { minHeight: '100vh', background: '#f5f5f5', padding: '24px 16px' },
    wrap:      { maxWidth: 680, margin: '0 auto' },
    title:     { fontSize: 20, fontWeight: 600, marginBottom: 20 },
    card:      { background: '#fff', borderRadius: 12, border: '1px solid #eee', padding: 16, marginBottom: 16 },
    item:      { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #f0f0f0' },
    icon:      { fontSize: 32, width: 48, textAlign: 'center' },
    name:      { flex: 1, fontWeight: 500 },
    qty:       { display: 'flex', alignItems: 'center', gap: 8 },
    qtyBtn:    { width: 28, height: 28, border: '1px solid #ddd', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    price:     { fontWeight: 600, minWidth: 70, textAlign: 'right' },
    remove:    { color: '#e44', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, padding: '0 4px' },
    sumRow:    { display: 'flex', justifyContent: 'space-between', padding: '6px 0', color: '#555', fontSize: 13 },
    totalRow:  { display: 'flex', justifyContent: 'space-between', padding: '10px 0 0', borderTop: '1px solid #eee', fontWeight: 600, fontSize: 15, marginTop: 4 },
    btn:       { width: '100%', height: 44, background: '#111', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 15, fontWeight: 500, marginTop: 12 },
    emptyWrap: { textAlign: 'center', padding: '60px 0' },
  };

  if (cart.length === 0) return (
    <div style={s.page}>
      <div style={{ ...s.wrap, ...s.emptyWrap }}>
        <div style={{ fontSize: 52 }}>🛒</div>
        <p style={{ marginTop: 12, fontSize: 16, color: '#888' }}>Your cart is empty</p>
        <button style={{ ...s.btn, marginTop: 20, maxWidth: 200 }} onClick={() => navigate('/')}>Browse Products</button>
      </div>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.wrap}>
        <div style={s.title}>Your Cart ({cart.length} items)</div>

        <div style={s.card}>
          {cart.map(p => (
            <div key={p.id} style={s.item}>
              <span style={s.icon}>{p.icon}</span>
              <div style={s.name}>
                <div>{p.name}</div>
                <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>₹{p.price.toLocaleString('en-IN')} each</div>
              </div>
              <div style={s.qty}>
                <button style={s.qtyBtn} onClick={() => changeQty(p.id, -1)}>−</button>
                <span style={{ minWidth: 20, textAlign: 'center' }}>{p.qty}</span>
                <button style={s.qtyBtn} onClick={() => changeQty(p.id, +1)}>+</button>
              </div>
              <div style={s.price}>₹{(p.price * p.qty).toLocaleString('en-IN')}</div>
              <button style={s.remove} onClick={() => removeItem(p.id)}>×</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={s.card}>
          <div style={s.sumRow}><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
          <div style={s.sumRow}>
            <span>Delivery</span>
            <span>{delivery === 0 ? <span style={{ color: '#2a9' }}>Free</span> : `₹${delivery}`}</span>
          </div>
          {delivery > 0 && <div style={{ fontSize: 12, color: '#aaa' }}>Add ₹{(5000 - subtotal).toLocaleString('en-IN')} more for free delivery</div>}
          <div style={s.totalRow}><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div>
          <button style={s.btn} onClick={() => navigate('/checkout')}>Proceed to Checkout →</button>
          <button style={{ ...s.btn, background: '#f5f5f5', color: '#111', marginTop: 8 }} onClick={() => navigate('/')}>← Continue Shopping</button>
        </div>
      </div>
    </div>
  );
}
