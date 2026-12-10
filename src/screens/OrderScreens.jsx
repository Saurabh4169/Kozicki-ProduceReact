import React from 'react';
import { ArrowLeft, Check, Truck, Clock, RotateCcw, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STAGES = ['Placed', 'Harvested', 'Packed', 'Out for Delivery', 'Delivered'];

export function OrderTrackingScreen() {
  const { activeOrder, navigate } = useApp();
  const order = activeOrder;
  if (!order) return null;

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '48px 18px 110px' }}>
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
    </div>
  );
}

export function OrderHistoryScreen() {
  const { orders, navigate, reorder } = useApp();

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '48px 18px 110px' }}>
      <h1 className="font-serif" style={{ fontSize: 24, color: 'var(--field-green)' }}>
        Your Orders
      </h1>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
        Track active deliveries or reorder in one tap
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: '#fff',
              borderRadius: 18,
              padding: 16,
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14.5, fontWeight: 800, color: 'var(--field-green)' }}>{order.id}</span>
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: 12,
                  background: order.status === 'Delivered' ? 'var(--leaf-green-light)' : 'var(--harvest-gold-soft)',
                  color: order.status === 'Delivered' ? 'var(--leaf-green)' : '#9C740C',
                }}
              >
                {order.status}
              </span>
            </div>

            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              {order.date} • {order.items.length} item{order.items.length > 1 ? 's' : ''} • ${order.total.toFixed(2)} CAD
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button
                onClick={() => navigate('tracking', { order, tab: 'orders' })}
                style={{
                  flex: 1,
                  background: 'var(--cream-bg)',
                  color: 'var(--field-green)',
                  padding: '10px',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                Track <ChevronRight size={14} />
              </button>
              <button
                onClick={() => reorder(order)}
                style={{
                  flex: 1,
                  background: 'var(--leaf-green)',
                  color: '#fff',
                  padding: '10px',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <RotateCcw size={13} /> Reorder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
