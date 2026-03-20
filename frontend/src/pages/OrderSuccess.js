import { useNavigate } from 'react-router-dom';

export default function OrderSuccess() {
  const navigate = useNavigate();
  const orderId = Math.floor(Math.random() * 90000 + 10000);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #eee', padding: '48px 32px', maxWidth: 400, width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Order Placed!</h2>
        <p style={{ color: '#555', marginBottom: 6 }}>Order <strong>#SM-{orderId}</strong> confirmed</p>
        <p style={{ color: '#888', fontSize: 13, marginBottom: 24 }}>Estimated delivery: 2–4 business days</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
          <span style={{ background: '#e8f5e9', color: '#2e7d32', fontSize: 12, padding: '4px 12px', borderRadius: 20 }}>📦 Packed in 24hrs</span>
          <span style={{ background: '#e3f2fd', color: '#1565c0', fontSize: 12, padding: '4px 12px', borderRadius: 20 }}>🔄 Easy Returns</span>
        </div>
        <button
          style={{ width: '100%', height: 44, background: '#111', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 15, fontWeight: 500 }}
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
