import React from 'react';
import { ArrowLeft, Check, Truck, Clock, RotateCcw, Phone, HelpCircle, CreditCard, PackageCheck } from 'lucide-react';
import { ProduceArt } from '../components/ProduceArt';
import { useApp } from '../context/AppContext';

const STAGES = ['Placed', 'Harvested', 'Packed', 'Out for Delivery', 'Delivered'];

export function OrderTrackingScreen() {
  const { activeOrder, navigate } = useApp();
  const order = activeOrder;
  if (!order) return null;

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '20px 18px 110px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <button
          onClick={() => navigate('orders', { tab: 'orders' })}
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: '#F4F7F2',
            border: '1px solid #DCE3D8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowLeft size={16} color="#1B2E12" />
        </button>
        <div>
          <h1 className="font-serif" style={{ fontSize: 21, color: 'var(--field-green)' }}>
            Order {order.id}
          </h1>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{order.address}</p>
        </div>
      </div>

      {/* Zero-egress Interactive Route Map */}
      <div
        style={{
          background: '#E8F0E3',
          borderRadius: 22,
          height: 170,
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid var(--border-light)',
          marginBottom: 16,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 350 170" fill="none">
          <path d="M0 40H350M0 110H350M90 0V170M250 0V170" stroke="#D5E3CE" strokeWidth="2" />
          <path
            d="M45 130 C 110 120, 150 65, 295 48"
            stroke="#4C8C2B"
            strokeWidth="4"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          <circle cx="45" cy="130" r="8" fill="#1B2E12" />
          <circle cx="295" cy="48" r="8" fill="#D9412B" />
          <circle cx="195" cy="76" r="14" fill="#4C8C2B" />
        </svg>
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: '#fff',
            padding: '6px 12px',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--field-green)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <Clock size={13} color="#4C8C2B" />
          ETA: 18 mins • Waterford
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            right: 12,
            background: 'var(--field-green)',
            color: '#fff',
            padding: '5px 10px',
            borderRadius: 12,
            fontSize: 11,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Truck size={13} color="#E3B52B" />
          Driver: Jon K.
        </div>
      </div>

      {/* 5-Stage Progress */}
      <div
        style={{
          background: '#fff',
          borderRadius: 20,
          padding: 18,
          border: '1px solid var(--border-light)',
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--field-green)', marginBottom: 14 }}>
          Farm-to-Door Progress
        </div>
        {STAGES.map((stage, idx) => {
          const done = idx <= order.stageIndex;
          const current = idx === order.stageIndex;
          return (
            <div key={stage} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: done ? 'var(--leaf-green)' : '#ECE9DE',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {done && <Check size={13} strokeWidth={3} />}
                </div>
                {idx < STAGES.length - 1 && (
                  <div
                    style={{
                      width: 2,
                      height: 22,
                      background: idx < order.stageIndex ? 'var(--leaf-green)' : '#ECE9DE',
                    }}
                  />
                )}
              </div>
              <div style={{ paddingTop: 2 }}>
                <div
                  style={{
                    fontSize: 13.5,
                    fontWeight: current ? 800 : 600,
                    color: done ? 'var(--field-green)' : 'var(--text-muted)',
                  }}
                >
                  {stage}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delivery Agent & Help */}
      <div
        style={{
          marginTop: 14,
          background: '#fff',
          borderRadius: 20,
          padding: 16,
          border: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Delivery Agent
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--field-green)', marginTop: 2 }}>
            Jon Kozicki
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 1 }}>
            (519) 410-9299
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href="tel:5194109299"
            style={{
              background: 'var(--leaf-green-light)',
              color: 'var(--leaf-green)',
              padding: '9px 12px',
              borderRadius: 12,
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              textDecoration: 'none',
            }}
          >
            <Phone size={14} /> Call
          </a>
          <button
            onClick={() => navigate('farm')}
            style={{
              background: '#F4F7F2',
              color: 'var(--field-green)',
              padding: '9px 12px',
              borderRadius: 12,
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <HelpCircle size={14} /> Help
          </button>
        </div>
      </div>

      {/* Order Items & Payment Summary */}
      <div
        style={{
          marginTop: 14,
          background: '#fff',
          borderRadius: 20,
          padding: 16,
          border: '1px solid var(--border-light)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--field-green)' }}>
            Order Summary ({order.items.length} items)
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 11,
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: 10,
              background: 'var(--leaf-green-light)',
              color: 'var(--leaf-green)',
            }}
          >
            <CreditCard size={11} /> Paid
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {order.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}>
              <span>
                <strong style={{ color: 'var(--field-green)' }}>{item.qty}×</strong> {item.name} ({item.unit})
              </span>
              <span style={{ fontWeight: 600, color: 'var(--field-green)' }}>
                ${(item.price * item.qty).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: 'var(--border-light)', margin: '12px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 800, color: 'var(--field-green)' }}>
          <span>Total (CAD)</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export function OrderHistoryScreen() {
  const { orders, navigate, reorder } = useApp();

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '20px 18px 110px' }}>
      <h1 className="font-serif" style={{ fontSize: 24, color: 'var(--field-green)' }}>
        Your Orders
      </h1>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
        Track active deliveries or reorder in one tap
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: '#fff',
              borderRadius: 18,
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              overflow: 'hidden',
            }}
          >
            {/* Left Status Column */}
            <div
              style={{
                width: 112,
                background: '#F4F7F2',
                padding: '14px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRight: '1px solid var(--border-light)',
              }}
            >
              <div>
                <PackageCheck size={18} color="#4C8C2B" />
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--field-green)', marginTop: 6, lineHeight: 1.25 }}>
                  {order.status === 'Delivered' ? 'Order delivered' : order.status}
                </div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>{order.date}</div>
            </div>

            {/* Right Details Column */}
            <div style={{ flex: 1, padding: '14px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--field-green)' }}>
                  ${order.total.toFixed(2)} CAD
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>
                  {order.id}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                {order.items.slice(0, 3).map((item, idx) => (
                  <div key={idx} style={{ width: 40, height: 40 }}>
                    <ProduceArt id={item.productId} height={40} rounded={10} />
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button
                  onClick={() => reorder(order)}
                  style={{
                    flex: 1,
                    background: 'var(--leaf-green-light)',
                    color: 'var(--leaf-green)',
                    padding: '8px',
                    borderRadius: 10,
                    fontSize: 12.5,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                  }}
                >
                  <RotateCcw size={12} /> Reorder
                </button>
                <button
                  onClick={() => navigate('tracking', { order, tab: 'orders' })}
                  style={{
                    flex: 1,
                    background: '#F4F7F2',
                    color: 'var(--field-green)',
                    padding: '8px',
                    borderRadius: 10,
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Track
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
