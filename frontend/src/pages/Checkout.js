import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep]   = useState(0);
  const [ship, setShip]   = useState({ name: '', email: '', addr: '', city: '', pin: '' });
  const [pay, setPay]     = useState('card');
  const [card, setCard]   = useState({ num: '', exp: '', cvv: '' });
  const [code, setCode]   = useState('');
  const [discount, setDis]= useState(0);
  const [discMsg, setMsg] = useState('');

  const subtotal  = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const discAmt   = Math.round(subtotal * discount);
  const delivery  = subtotal - discAmt > 5000 ? 0 : 99;
  const total     = subtotal - discAmt + delivery;

  const applyCode = () => {
    const c = code.trim().toUpperCase();
    if (c === 'NEWYEAR') { setDis(0.2); setMsg('20% off applied!'); }
    else if (c === 'SAVE10') { setDis(0.1); setMsg('10% off applied!'); }
    else { setDis(0); setMsg('invalid'); }
  };

  const shipValid = ship.name && ship.email && ship.addr && ship.city && ship.pin.length === 6;
  const payValid  = pay === 'upi' || pay === 'cod' || (card.num.length === 16 && card.exp && card.cvv.length === 3);

  const placeOrder = () => {
    clearCart();
    navigate('/order-success');
  };

  const s = {
    page:      { minHeight: '100vh', background: '#f5f5f5', padding: '24px 16px' },
    wrap:      { maxWidth: 480, margin: '0 auto' },
    title:     { fontSize: 20, fontWeight: 600, marginBottom: 20 },
    steps:     { display: 'flex', marginBottom: 24 },
    stepItem:  { flex: 1, textAlign: 'center', fontSize: 12, color: '#aaa' },
    dot:       (i) => ({ width: 28, height: 28, borderRadius: '50%', margin: '0 auto 4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, background: i < step ? '#111' : i === step ? '#2196f3' : '#eee', color: i <= step ? '#fff' : '#aaa' }),
    card:      { background: '#fff', borderRadius: 12, border: '1px solid #eee', padding: 16, marginBottom: 16 },
    label:     { display: 'block', fontSize: 12, color: '#888', marginBottom: 4 },
    input:     { width: '100%', height: 38, border: '1px solid #ddd', borderRadius: 8, padding: '0 10px', outline: 'none', marginBottom: 10 },
    row:       { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
    payOpt:    (sel) => ({ flex: 1, padding: '10px 6px', border: sel ? '1px solid #2196f3' : '1px solid #ddd', borderRadius: 8, textAlign: 'center', cursor: 'pointer', fontSize: 13, color: sel ? '#2196f3' : '#111', background: sel ? '#e8f4ff' : '#fff' }),
    payRow:    { display: 'flex', gap: 8, marginBottom: 14 },
    sumRow:    { display: 'flex', justifyContent: 'space-between', padding: '5px 0', color: '#555', fontSize: 13 },
    totalRow:  { display: 'flex', justifyContent: 'space-between', padding: '10px 0 0', borderTop: '1px solid #eee', fontWeight: 600, fontSize: 15, marginTop: 4 },
    btn:       { width: '100%', height: 44, background: '#111', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 15, fontWeight: 500, marginTop: 12 },
    btnDis:    { width: '100%', height: 44, background: '#ccc', color: '#fff', border: 'none', borderRadius: 10, cursor: 'not-allowed', fontSize: 15, fontWeight: 500, marginTop: 12 },
    discRow:   { display: 'flex', gap: 8, marginBottom: 6 },
    discInput: { flex: 1, height: 36, border: '1px solid #ddd', borderRadius: 8, padding: '0 10px', outline: 'none' },
    applyBtn:  { height: 36, padding: '0 14px', border: '1px solid #ddd', borderRadius: 8, background: '#f5f5f5', cursor: 'pointer' },
  };

  return (
    <div style={s.page}>
      <div style={s.wrap}>
        <div style={s.title}>Checkout</div>

        {/* Steps */}
        <div style={s.steps}>
          {['Address', 'Payment', 'Review'].map((lbl, i) => (
            <div key={i} style={s.stepItem}>
              <div style={s.dot(i)}>{i < step ? '✓' : i + 1}</div>
              {lbl}
            </div>
          ))}
        </div>

        {/* Step 0: Address */}
        {step === 0 && (
          <div style={s.card}>
            <div style={{ fontWeight: 600, marginBottom: 14 }}>Delivery Address</div>
            <div style={s.row}>
              <div><label style={s.label}>Full Name</label><input style={s.input} value={ship.name} onChange={e => setShip({ ...ship, name: e.target.value })} placeholder="Rohan Mehta" /></div>
              <div><label style={s.label}>Email</label><input style={s.input} value={ship.email} onChange={e => setShip({ ...ship, email: e.target.value })} placeholder="rohan@email.com" /></div>
            </div>
            <label style={s.label}>Address</label>
            <input style={s.input} value={ship.addr} onChange={e => setShip({ ...ship, addr: e.target.value })} placeholder="123 MG Road, Bandra" />
            <div style={s.row}>
              <div><label style={s.label}>City</label><input style={s.input} value={ship.city} onChange={e => setShip({ ...ship, city: e.target.value })} placeholder="Mumbai" /></div>
              <div><label style={s.label}>PIN Code</label><input style={s.input} value={ship.pin} onChange={e => setShip({ ...ship, pin: e.target.value.replace(/\D/g, '').slice(0, 6) })} placeholder="400001" /></div>
            </div>
            <button style={shipValid ? s.btn : s.btnDis} disabled={!shipValid} onClick={() => setStep(1)}>Continue to Payment →</button>
          </div>
        )}

        {/* Step 1: Payment */}
        {step === 1 && (
          <div style={s.card}>
            <div style={{ fontWeight: 600, marginBottom: 14 }}>Payment</div>
            <div style={s.payRow}>
              {['card', 'upi', 'cod'].map(m => (
                <div key={m} style={s.payOpt(pay === m)} onClick={() => setPay(m)}>
                  {m === 'card' ? '💳 Card' : m === 'upi' ? '📱 UPI' : '💵 COD'}
                </div>
              ))}
            </div>
            {pay === 'card' && <>
              <label style={s.label}>Card Number</label>
              <input style={s.input} value={card.num} onChange={e => setCard({ ...card, num: e.target.value.replace(/\D/g, '').slice(0, 16) })} placeholder="1234 5678 9012 3456" />
              <div style={s.row}>
                <div><label style={s.label}>Expiry</label><input style={s.input} value={card.exp} onChange={e => setCard({ ...card, exp: e.target.value })} placeholder="MM/YY" maxLength={5} /></div>
                <div><label style={s.label}>CVV</label><input style={s.input} type="password" value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })} placeholder="•••" /></div>
              </div>
            </>}
            {pay === 'upi' && <><label style={s.label}>UPI ID</label><input style={s.input} placeholder="yourname@upi" /></>}
            {pay === 'cod' && <p style={{ color: '#888', padding: '8px 0' }}>Pay cash when your order arrives.</p>}

            {/* Coupon */}
            <div style={{ marginTop: 8 }}>
              <label style={s.label}>Coupon Code</label>
              <div style={s.discRow}>
                <input style={s.discInput} placeholder="Try NEWYEAR or SAVE10" value={code} onChange={e => setCode(e.target.value)} />
                <button style={s.applyBtn} onClick={applyCode}>Apply</button>
              </div>
              {discMsg && discMsg !== 'invalid' && <div style={{ fontSize: 12, color: '#2a9' }}>✓ {discMsg}</div>}
              {discMsg === 'invalid' && <div style={{ fontSize: 12, color: '#e44' }}>Invalid code</div>}
            </div>

            <button style={payValid ? s.btn : s.btnDis} disabled={!payValid} onClick={() => setStep(2)}>Review Order →</button>
          </div>
        )}

        {/* Step 2: Review */}
        {step === 2 && (
          <div style={s.card}>
            <div style={{ fontWeight: 600, marginBottom: 14 }}>Order Summary</div>
            {cart.map(p => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, borderBottom: '1px solid #f5f5f5' }}>
                <span>{p.icon} {p.name} × {p.qty}</span>
                <span style={{ fontWeight: 500 }}>₹{(p.price * p.qty).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div style={{ marginTop: 12 }}>
              <div style={s.sumRow}><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
              {discount > 0 && <div style={{ ...s.sumRow, color: '#2a9' }}><span>Discount</span><span>−₹{discAmt.toLocaleString('en-IN')}</span></div>}
              <div style={s.sumRow}><span>Delivery</span><span>{delivery === 0 ? <span style={{ color: '#2a9' }}>Free</span> : `₹${delivery}`}</span></div>
              <div style={s.totalRow}><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div>
            </div>
            <button style={s.btn} onClick={placeOrder}>Place Order · ₹{total.toLocaleString('en-IN')}</button>
          </div>
        )}
      </div>
    </div>
  );
}
