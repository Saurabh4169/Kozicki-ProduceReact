import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Truck, Clock, RotateCcw, Phone, HelpCircle, CreditCard, PackageCheck } from 'lucide-react';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ProduceArt } from '../components/ProduceArt';
import { useApp } from '../context/AppContext';

const ROUTE_COORDS = [
  [42.9318, -80.2948], // Mechanic St W
  [42.9326, -80.2916], // Mechanic St & Main St S
  [42.9344, -80.2925], // Main St S heading north
  [42.9355, -80.2898], // Alice St turn
  [42.9362, -80.2865], // Alice St
  [42.9367, -80.2838], // 42 Alice St, Waterford
];

const farmIcon = L.divIcon({
  className: '',
  html: '<div style="width:14px;height:14px;border-radius:50%;background:#1B2E12;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>',
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const homeIcon = L.divIcon({
  className: '',
  html: '<div style="width:16px;height:16px;border-radius:50%;background:#D9412B;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const vanIcon = L.divIcon({
  className: '',
  html: '<div style="width:28px;height:28px;border-radius:50%;background:#4C8C2B;border:2.5px solid #fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(76,140,43,0.5);font-size:14px;">🏍️</div>',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const STAGES = ['Placed', 'Harvested', 'Packed', 'Out for Delivery', 'Delivered'];

export function OrderTrackingScreen() {
  const { activeOrder, navigate } = useApp();
  const [vanIdx, setVanIdx] = useState(1);
  const [tip, setTip] = useState('$5.00');
  const order = activeOrder;

  useEffect(() => {
    const timer = setInterval(() => {
      setVanIdx((prev) => (prev + 1) % ROUTE_COORDS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  if (!order) return null;

  const hSteps = ['Accepted', 'Harvested', 'Packed', 'Delivered'];
  const activeStepIdx = Math.min(order.stageIndex, 3);

  return (
    <div className="screen-scroll animate-fade" style={{ background: '#FFFFFF', paddingBottom: 110 }}>
      {/* Top Full-Bleed Map */}
      <div style={{ position: 'relative', height: 280, width: '100%', background: '#E8F0E3' }}>
        <MapContainer
          center={[42.934, -80.289]}
          zoom={14}
          zoomControl={false}
          attributionControl={false}
          style={{ width: '100%', height: '100%', zIndex: 1 }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Polyline positions={ROUTE_COORDS} pathOptions={{ color: '#4C8C2B', weight: 4 }} />
          <Marker position={ROUTE_COORDS[0]} icon={farmIcon} />
          <Marker position={ROUTE_COORDS[ROUTE_COORDS.length - 1]} icon={homeIcon} />
          <Marker position={ROUTE_COORDS[vanIdx]} icon={vanIcon} />
        </MapContainer>

        {/* Floating Header */}
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            right: 16,
            zIndex: 400,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => navigate('orders', { tab: 'orders' })}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#FFFFFF',
              border: '1px solid #DCE3D8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            }}
          >
            <ArrowLeft size={16} color="#1B2E12" />
          </button>
          <span
            style={{
              background: 'rgba(255,255,255,0.92)',
              padding: '6px 14px',
              borderRadius: 20,
              fontSize: 14,
              fontWeight: 700,
              color: '#1B2E12',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            Tracking Order
          </span>
          <button
            onClick={() => navigate('help')}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#FFFFFF',
              border: '1px solid #DCE3D8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            }}
          >
            <HelpCircle size={16} color="#1B2E12" />
          </button>
        </div>
      </div>

      {/* Rounded White Bottom Sheet */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          marginTop: -24,
          background: '#FFFFFF',
          borderRadius: '28px 28px 0 0',
          padding: '20px 18px 0',
          boxShadow: '0 -6px 24px rgba(27, 46, 18, 0.08)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--field-green)' }}>
              {order.status}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
              Arriving in 18 mins • {order.id}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--field-green)' }}>2045</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Your code</div>
          </div>
        </div>

        {/* Horizontal 4-Step Progress */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, marginBottom: 18 }}>
          {hSteps.map((label, idx) => {
            const done = idx <= activeStepIdx;
            return (
              <React.Fragment key={label}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: done ? 'var(--leaf-green)' : '#F4F7F2',
                      border: done ? 'none' : '1px solid #EAEDE8',
                      color: done ? '#fff' : '#8B9685',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={14} strokeWidth={2.8} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: done ? 700 : 500, color: done ? 'var(--field-green)' : 'var(--text-muted)' }}>
                    {label}
                  </span>
                </div>
                {idx < hSteps.length - 1 && (
                  <div style={{ flex: 1, height: 2, background: idx < activeStepIdx ? 'var(--leaf-green)' : '#EAEDE8', margin: '0 4px 18px' }} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Driver Card */}
        <div
          style={{
            background: '#F8FAF7',
            borderRadius: 18,
            padding: '12px 14px',
            border: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'var(--field-green)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              JK
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>Jon Kozicki</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Coming to you ★ 4.9</div>
            </div>
          </div>
          <a
            href="tel:5194109299"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'var(--leaf-green-light)',
              color: 'var(--leaf-green)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Phone size={16} />
          </a>
        </div>

        {/* Tip Your Driver */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>Tip your driver</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, marginBottom: 10 }}>
            Every bit supports our local Waterford team
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['$2.00', '$5.00', '$10.00', '$15.00'].map((amt) => {
              const active = tip === amt;
              return (
                <button
                  key={amt}
                  onClick={() => setTip(amt)}
                  style={{
                    flex: 1,
                    padding: '8px 0',
                    borderRadius: 20,
                    fontSize: 12.5,
                    fontWeight: 700,
                    background: active ? 'var(--leaf-green-light)' : '#fff',
                    color: active ? 'var(--leaf-green)' : 'var(--field-green)',
                    border: active ? '1.5px solid var(--leaf-green)' : '1px solid var(--border-light)',
                  }}
                >
                  {amt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Order Summary */}
        <div style={{ background: '#fff', borderRadius: 18, padding: 14, border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--field-green)' }}>Order Summary ({order.items.length} items)</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 10, background: 'var(--leaf-green-light)', color: 'var(--leaf-green)' }}>
              <CreditCard size={11} /> Paid
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {order.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                <span><strong style={{ color: 'var(--field-green)' }}>{item.qty}×</strong> {item.name} ({item.unit})</span>
                <span style={{ fontWeight: 600, color: 'var(--field-green)' }}>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: 'var(--border-light)', margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14.5, fontWeight: 800, color: 'var(--field-green)' }}>
            <span>Total (CAD)</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderHistoryScreen() {
  const { orders, navigate, reorder } = useApp();

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '0 18px 110px' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          margin: '0 -18px',
          padding: '18px 18px 12px',
          borderBottom: '1px solid #EAEDE8',
        }}
      >
        <h1 className="font-serif" style={{ fontSize: 24, color: 'var(--field-green)' }}>
          Your Orders
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
          Track active deliveries or reorder in one tap
        </p>
      </div>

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
