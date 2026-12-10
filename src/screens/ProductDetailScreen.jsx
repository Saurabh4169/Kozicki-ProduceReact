import React, { useState } from 'react';
import { ArrowLeft, Calendar, Info, Minus, Plus, Bell, Check } from 'lucide-react';
import { ProduceArt } from '../components/ProduceArt';
import { useApp } from '../context/AppContext';

export function ProductDetailScreen() {
  const { selectedProduct: p, navigate, addToCart, notifyList, toggleNotify } = useApp();
  const [unitIdx, setUnitIdx] = useState(0);
  const [qty, setQty] = useState(1);

  if (!p) return null;

  const selectedUnit = p.units[unitIdx] || p.units[0];
  const unitPrice = (p.price * selectedUnit.multiplier).toFixed(2);
  const totalPrice = (Number(unitPrice) * qty).toFixed(2);
  const isNotified = notifyList.includes(p.id);

  return (
    <div className="screen-scroll animate-fade" style={{ background: '#fff', paddingBottom: 100 }}>
      {/* Top Bar */}
      <div
        style={{
          position: 'relative',
          padding: '44px 18px 18px',
          background: 'var(--cream-bg)',
        }}
      >
        <button
          onClick={() => navigate('shop', { tab: 'shop' })}
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: '#F4F7F2',
            border: '1px solid #DCE3D8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(27,46,18,0.08)',
            marginBottom: 14,
          }}
        >
          <ArrowLeft size={16} color="#1B2E12" />
        </button>

        <ProduceArt id={p.id} height={210} rounded={24} />
      </div>

      {/* Content */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: 'var(--leaf-green)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              {p.category}
            </span>
            <h1 className="font-serif" style={{ fontSize: 25, color: 'var(--field-green)', marginTop: 2 }}>
              {p.name}
            </h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--leaf-green)' }}>
              ${unitPrice}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>CAD / {selectedUnit.label}</div>
          </div>
        </div>

        <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-secondary)', marginTop: 12 }}>
          {p.description}
        </p>

        {/* Unit Selector */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--field-green)', marginBottom: 8 }}>
            Select Size / Unit
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {p.units.map((u, idx) => {
              const active = idx === unitIdx;
              return (
                <button
                  key={u.label}
                  onClick={() => setUnitIdx(idx)}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 14,
                    fontSize: 13,
                    fontWeight: 600,
                    background: active ? 'var(--leaf-green-light)' : '#fff',
                    color: active ? 'var(--leaf-green)' : 'var(--text-secondary)',
                    border: active ? '1.5px solid var(--leaf-green)' : '1.5px solid var(--border-light)',
                  }}
                >
                  {u.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Harvest Season & Storage Tips */}
        <div
          style={{
            marginTop: 20,
            background: 'var(--cream-bg)',
            borderRadius: 18,
            padding: 14,
            border: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Calendar size={17} color="#4C8C2B" />
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--field-green)' }}>Harvest Season</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{p.season}</div>
            </div>
          </div>
          <div style={{ height: 1, background: 'var(--border-light)' }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Info size={17} color="#4C8C2B" style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--field-green)' }}>Storage Tips</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>{p.storage}</div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div style={{ marginTop: 22 }}>
          {p.status === 'in_season' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'var(--cream-bg)',
                  borderRadius: 16,
                  padding: '8px 12px',
                  border: '1px solid var(--border-light)',
                }}
              >
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: 4 }}>
                  <Minus size={16} color="#1B2E12" />
                </button>
                <span style={{ fontSize: 15, fontWeight: 700, minWidth: 18, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ padding: 4 }}>
                  <Plus size={16} color="#1B2E12" />
                </button>
              </div>

              <button
                onClick={() => addToCart(p, selectedUnit, qty)}
                style={{
                  flex: 1,
                  background: 'var(--leaf-green)',
                  color: '#fff',
                  padding: '15px 18px',
                  borderRadius: 16,
                  fontSize: 15,
                  fontWeight: 700,
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                Add to Cart • ${totalPrice}
              </button>
            </div>
          ) : p.status === 'out_of_stock' ? (
            <div
              style={{
                background: '#F4F4F0',
                color: 'var(--text-secondary)',
                padding: '15px',
                borderRadius: 16,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              Currently Out of Stock — Fresh pick tomorrow morning
            </div>
          ) : (
            <button
              onClick={() => toggleNotify(p.id)}
              style={{
                width: '100%',
                background: isNotified ? 'var(--leaf-green-light)' : 'var(--field-green)',
                color: isNotified ? 'var(--leaf-green)' : '#fff',
                padding: '15px',
                borderRadius: 16,
                fontSize: 14.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              {isNotified ? <Check size={17} /> : <Bell size={17} />}
              {isNotified ? 'Subscribed to Harvest Alert' : `Out of Season (${p.season}) — Notify Me`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
