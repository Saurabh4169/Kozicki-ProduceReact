import React from 'react';
import { Home, Store, ShoppingBag, Package, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TABS = [
  { id: 'home', label: 'Home', icon: Home, screen: 'home' },
  { id: 'shop', label: 'Shop', icon: Store, screen: 'shop' },
  { id: 'cart', label: 'Cart', icon: ShoppingBag, screen: 'cart' },
  { id: 'orders', label: 'Orders', icon: Package, screen: 'orders' },
  { id: 'account', label: 'Account', icon: User, screen: 'account' },
];

export function BottomNav() {
  const { activeTab, navigate, cartCount } = useApp();

  return (
    <>
      {activeTab === 'home' && (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 92,
            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(235, 244, 229, 0.85) 55%, #EBF4E5 100%)',
            pointerEvents: 'none',
            zIndex: 35,
          }}
        />
      )}
      <div
        className="bottom-nav"
      style={{
        position: 'absolute',
        bottom: 16,
        left: 18,
        right: 18,
        background: '#FFFFFF',
        borderRadius: 36,
        padding: '6px 8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #EAEDE8',
        boxShadow: '0 10px 28px rgba(27, 46, 18, 0.14)',
        zIndex: 40,
      }}
    >
      {TABS.map((t) => {
        const Icon = t.icon;
        const isActive = activeTab === t.id;
        return (
          <button
            key={t.id}
            onClick={() => navigate(t.screen, { tab: t.id })}
            aria-label={t.label}
            style={{
              width: 52,
              height: 46,
              borderRadius: 23,
              background: isActive ? '#4C8C2B' : 'transparent',
              color: isActive ? '#FFFFFF' : '#5A6653',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              position: 'relative',
              transition: 'all 0.2s ease',
              boxShadow: isActive ? '0 4px 12px rgba(76, 140, 43, 0.45)' : 'none',
            }}
          >
            <Icon size={17} strokeWidth={isActive ? 2.4 : 1.9} />
            <span style={{ fontSize: 9.5, fontWeight: isActive ? 700 : 600, lineHeight: 1 }}>
              {t.label}
            </span>
            {t.id === 'cart' && cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 3,
                  right: 7,
                  background: '#D9412B',
                  color: '#fff',
                  fontSize: 9.5,
                  fontWeight: 700,
                  minWidth: 15,
                  height: 15,
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 3px',
                  border: '1.5px solid #FFFFFF',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
    </>
  );
}
