import React from 'react';
import {
  MapPin,
  CreditCard,
  Package,
  Award,
  HelpCircle,
  Sprout,
  ChevronRight,
  ArrowLeft,
  Phone,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { ADDRESSES } from '../data/produceData';
import { useApp } from '../context/AppContext';

export function AccountScreen() {
  const { user, selectedAddress, setSelectedAddress, orders, navigate } = useApp();

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const menuItems = [
    { icon: HelpCircle, label: 'Help & Farm Support', sub: 'Call (519) 410-7656', action: () => navigate('farm') },
    { icon: CreditCard, label: 'Payment Methods', sub: 'Visa •••• 4242, Apple Pay', action: () => {} },
    { icon: Package, label: 'Past Orders', sub: `Last: ${orders[0]?.date} • $${orders[0]?.total.toFixed(2)}`, action: () => navigate('orders', { tab: 'orders' }) },
    { icon: Award, label: 'Harvest Rewards', sub: `${user.points} pts available`, action: () => {} },
    { icon: Sprout, label: 'Our Farm Story (Est. 1941)', sub: 'Waterford, Ontario • 400 Acres', action: () => navigate('farm') },
  ];

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '18px 18px 110px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Logo size="sm" />
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Customer Portal</span>
      </div>

      {/* Profile Card (RouteMate layout language in Kozicki Farm Green) */}
      <div
        style={{
          background: '#fff',
          borderRadius: 22,
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-light)',
          marginBottom: 18,
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #1B2E12 0%, #3B7020 100%)',
            padding: '18px 16px',
            color: '#fff',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.16)',
                border: '1.5px solid rgba(255,255,255,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {initials}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 17, fontWeight: 700 }}>{user.name}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                    fontSize: 10.5,
                    background: 'rgba(227,181,43,0.2)',
                    color: '#E3B52B',
                    padding: '2px 8px',
                    borderRadius: 10,
                    fontWeight: 600,
                  }}
                >
                  <ShieldCheck size={11} /> Local Member
                </span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 3 }}>{user.phone}</div>
              <div style={{ fontSize: 12, color: '#E3B52B' }}>{user.email}</div>
            </div>
          </div>
        </div>

        {/* Default Delivery Address Selector */}
        <div style={{ padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
            <MapPin size={13} color="#4C8C2B" />
            Default Delivery Address
          </div>
          <select
            value={selectedAddress.id}
            onChange={(e) => {
              const found = ADDRESSES.find((a) => a.id === e.target.value);
              if (found) setSelectedAddress(found);
            }}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid var(--border-light)',
              background: 'var(--cream-bg)',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--field-green)',
            }}
          >
            {ADDRESSES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label} — {a.street}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Menu List */}
      <div
        style={{
          background: '#fff',
          borderRadius: 22,
          border: '1px solid var(--border-light)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={item.action}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderTop: idx > 0 ? '1px solid var(--border-light)' : 'none',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon size={19} color="#4C8C2B" />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{item.sub}</div>
                </div>
              </div>
              <ChevronRight size={16} color="#8B9685" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function OurFarmScreen() {
  const { navigate } = useApp();

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', paddingBottom: 110 }}>
      <div
        style={{
          background: 'linear-gradient(155deg, #1B2E12 0%, #4C8C2B 100%)',
          padding: '46px 20px 28px',
          color: '#fff',
        }}
      >
        <button
          onClick={() => navigate('account', { tab: 'account' })}
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.22)',
            border: '1px solid rgba(255,255,255,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 14,
          }}
        >
          <ArrowLeft size={16} color="#fff" />
        </button>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: '#E3B52B', letterSpacing: '0.08em' }}>
          FARMING = FAMILY
        </span>
        <h1 className="font-serif" style={{ fontSize: 26, marginTop: 4 }}>
          Kozicki Produce Since 1941
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.82)', marginTop: 4 }}>
          400 Acres in Waterford, Norfolk County, Ontario
        </p>
      </div>

      <div style={{ padding: '18px 18px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid var(--border-light)' }}>
          <h3 className="font-serif" style={{ fontSize: 16, color: 'var(--field-green)' }}>
            1941 — First Generation
          </h3>
          <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--text-secondary)', marginTop: 6 }}>
            Grandfather Joseph Kozicki came from Ukraine to Canada, settling in Ontario in 1941. He began growing tomatoes and cucumbers for local Ontario canners.
          </p>
        </div>

        <div style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid var(--border-light)' }}>
          <h3 className="font-serif" style={{ fontSize: 16, color: 'var(--field-green)' }}>
            1989 — Second Generation
          </h3>
          <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--text-secondary)', marginTop: 6 }}>
            Mark Kozicki took over the farm with his wife Bonnie, expanding the fields, building a family trucking operation, and growing Norfolk County’s finest produce.
          </p>
        </div>

        <div style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid var(--border-light)' }}>
          <h3 className="font-serif" style={{ fontSize: 16, color: 'var(--field-green)' }}>
            2016 – Today — Third Generation
          </h3>
          <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--text-secondary)', marginTop: 6 }}>
            Now farming 400 acres of Field & Roma Tomatoes, Bell & Shepherd Peppers, Pumpkins, Sweet Corn, Beans, and Strawberries—delivered fresh to your door.
          </p>
        </div>

        <div style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid var(--border-light)' }}>
          <h3 className="font-serif" style={{ fontSize: 16, color: 'var(--field-green)', marginBottom: 8 }}>
            Visit or Contact Us
          </h3>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={15} color="#4C8C2B" /> 1151 Conc. 5 Townsend, RR# 1 Waterford, ON N0E 1Y0
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Phone size={15} color="#4C8C2B" /> 519-410-7656 • 226-951-0212
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Mail size={15} color="#4C8C2B" /> joe@kozickiproduce.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
