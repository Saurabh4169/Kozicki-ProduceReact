import React, { useState } from 'react';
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
  Pencil,
  MessageSquare,
  X,
  ChevronDown,
  Check,
  LogOut,
  Send,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

export function AccountScreen() {
  const { user, setUser, addresses, selectedAddress, setSelectedAddress, orders, navigate } = useApp();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editEmail, setEditEmail] = useState(user.email);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enqMsg, setEnqMsg] = useState('');
  const [enqSent, setEnqSent] = useState(false);
  const [addrOpen, setAddrOpen] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser((u) => ({
      ...u,
      name: editName.trim() || u.name,
      phone: editPhone.trim() || u.phone,
      email: editEmail.trim() || u.email,
    }));
    setEditing(false);
  };

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const menuItems = [
    { icon: HelpCircle, label: 'Help & Support', sub: 'FAQs, order help & call support', action: () => navigate('help') },
    { icon: MapPin, label: 'Saved Addresses', sub: `${addresses.length} saved delivery locations`, action: () => navigate('addresses') },
    { icon: CreditCard, label: 'Payment Methods', sub: 'Manage cards, Apple Pay & Google Pay', action: () => navigate('payments') },
    { icon: MessageSquare, label: 'For Enquiries', sub: 'Send a message to our farm team', action: () => { setEnqSent(false); setShowEnquiry(true); } },
    { icon: Package, label: 'Past Orders', sub: `Last: ${orders[0]?.date} • $${orders[0]?.total.toFixed(2)}`, action: () => navigate('orders', { tab: 'orders' }) },
    { icon: Award, label: 'Harvest Rewards', sub: `${user.points} pts • 7-Day $20 Streak`, action: () => navigate('rewards') },
    { icon: Sprout, label: 'Our Farm Story (Est. 1941)', sub: 'Waterford, Ontario • 400 Acres', action: () => navigate('farm') },
  ];

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '0 18px 110px' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          margin: '0 -18px 14px',
          padding: '16px 18px 12px',
          borderBottom: '1px solid #EAEDE8',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Logo size="sm" />
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Customer Portal</span>
      </div>

      {/* Profile Card (RouteMate layout language in Kozicki Farm Green) */}
      <div
        style={{
          background: '#fff',
          borderRadius: 22,
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-light)',
          marginBottom: 18,
          position: 'relative',
          zIndex: 20,
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #1B2E12 0%, #3B7020 100%)',
            padding: '18px 16px',
            color: '#fff',
            borderRadius: '22px 22px 0 0',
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
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 17, fontWeight: 700 }}>{user.name}</span>
                <button
                  onClick={() => setEditing(!editing)}
                  aria-label="Edit Profile"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                  }}
                >
                  <Pencil size={13} />
                </button>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 3 }}>{user.phone}</div>
              <div style={{ fontSize: 12, color: '#E3B52B' }}>{user.email}</div>
            </div>
          </div>
        </div>

        {/* Default Delivery Address Selector (shadcn-style Select) */}
        <div style={{ padding: '14px 16px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
            <MapPin size={13} color="#4C8C2B" />
            Default Delivery Address
          </div>
          <button
            type="button"
            onClick={() => setAddrOpen(!addrOpen)}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 12,
              border: addrOpen ? '1.5px solid #4C8C2B' : '1px solid var(--border-light)',
              background: '#FFFFFF',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--field-green)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              textAlign: 'left',
              boxShadow: addrOpen ? '0 0 0 3px rgba(76, 140, 43, 0.12)' : '0 1px 2px rgba(0,0,0,0.03)',
            }}
          >
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {selectedAddress.label} — {selectedAddress.street}
            </span>
            <ChevronDown size={15} color="#5A6653" style={{ flexShrink: 0, transform: addrOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }} />
          </button>

          {addrOpen && (
            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                top: 'calc(100% - 6px)',
                background: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid #EAEDE8',
                boxShadow: '0 12px 32px rgba(27, 46, 18, 0.16)',
                padding: 6,
                zIndex: 30,
              }}
            >
              {addresses.map((a) => {
                const isSel = a.id === selectedAddress.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setSelectedAddress(a);
                      setAddrOpen(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '9px 10px',
                      borderRadius: 10,
                      background: isSel ? '#F4F7F2' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontSize: 13, fontWeight: isSel ? 700 : 600, color: 'var(--field-green)' }}>{a.label}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {a.street}
                      </div>
                    </div>
                    {isSel && <Check size={15} color="#4C8C2B" style={{ flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>
          )}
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

      {/* Compact BigBasket-style Sign Out */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
        <button
          onClick={() => navigate('login')}
          style={{
            background: '#FFFFFF',
            color: '#D9412B',
            padding: '8px 20px',
            borderRadius: 20,
            fontSize: 13,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            border: '1px solid rgba(217, 65, 43, 0.25)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>

      {/* Modern Edit Profile Modal */}
      {editing && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(27, 46, 18, 0.45)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 80,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 340,
              background: '#fff',
              borderRadius: 22,
              padding: 20,
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 className="font-serif" style={{ fontSize: 19, color: 'var(--field-green)' }}>
                Edit Profile
              </h3>
              <button onClick={() => setEditing(false)} style={{ color: '#5A6653' }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 700, color: '#5A6653', display: 'block', marginBottom: 4 }}>Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1.5px solid #EAEDE8', fontSize: 13.5 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 700, color: '#5A6653', display: 'block', marginBottom: 4 }}>Phone Number</label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1.5px solid #EAEDE8', fontSize: 13.5 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 700, color: '#5A6653', display: 'block', marginBottom: 4 }}>Email Address</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1.5px solid #EAEDE8', fontSize: 13.5 }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  style={{ flex: 1, padding: '11px', borderRadius: 12, background: '#F4F7F2', color: '#5A6653', fontSize: 13.5, fontWeight: 600 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ flex: 1, padding: '11px', borderRadius: 12, background: 'var(--leaf-green)', color: '#fff', fontSize: 13.5, fontWeight: 700 }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modern Enquiry Modal */}
      {showEnquiry && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(27, 46, 18, 0.45)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 80,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 340,
              background: '#fff',
              borderRadius: 22,
              padding: 20,
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="font-serif" style={{ fontSize: 19, color: 'var(--field-green)' }}>
                Farm Enquiry
              </h3>
              <button onClick={() => setShowEnquiry(false)} style={{ color: '#5A6653' }}>
                <X size={18} />
              </button>
            </div>
            {enqSent ? (
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--leaf-green)' }}>
                  Thank you! Your enquiry has been sent.
                </p>
                <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Our Waterford farm team will reply shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEnqSent(true);
                  setEnqMsg('');
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input
                  type="text"
                  defaultValue={user.name}
                  placeholder="Your Name"
                  required
                  style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #EAEDE8', fontSize: 13.5 }}
                />
                <input
                  type="text"
                  defaultValue={user.email}
                  placeholder="Email or Phone"
                  required
                  style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #EAEDE8', fontSize: 13.5 }}
                />
                <textarea
                  rows={3}
                  placeholder="Ask about bulk orders, wholesale, or seasonal availability..."
                  value={enqMsg}
                  onChange={(e) => setEnqMsg(e.target.value)}
                  required
                  style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #EAEDE8', fontSize: 13.5, resize: 'none' }}
                />
                <button
                  type="submit"
                  style={{
                    background: 'var(--leaf-green)',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: 14,
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function HelpSupportScreen() {
  const { orders, reorder, navigate } = useApp();
  const [openFaq, setOpenFaq] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! Welcome to Kozicki Produce Support. How can we help with your order today?' },
  ]);
  const latest = orders[0];

  const sendChat = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();
    let reply = 'Thanks for reaching out! Our Waterford farm team is checking this for you. For urgent help, call (519) 410-9299.';
    if (lower.includes('order') || lower.includes('where')) {
      reply = `Your latest order (${latest?.id || 'KP-4821'}) is "${latest?.status || 'Out for Delivery'}". You can track it live from the Orders tab!`;
    } else if (lower.includes('missing') || lower.includes('damaged')) {
      reply = 'Sorry about that! We will replace any missing or damaged produce on the next delivery or issue an instant credit.';
    } else if (lower.includes('slot') || lower.includes('time')) {
      reply = 'You can update your delivery window before dispatch. Let us know your preferred 2-hour slot!';
    }
    setMessages((prev) => [...prev, { from: 'user', text: clean }, { from: 'bot', text: reply }]);
    setChatInput('');
  };

  const faqs = [
    { q: 'Account Related', sub: 'Profile, Phone Number, Address and more.', a: 'You can update your name, phone, email, and saved addresses anytime from the Account tab.' },
    { q: 'Delivery Related', sub: 'Tracking, Status, Delivery Zones and more.', a: 'We deliver within 35 km of Waterford, ON. Track your order live from Harvested to Delivered.' },
    { q: 'Payment Related', sub: 'Cards, Apple Pay, Google Pay.', a: 'We accept Visa, Mastercard, Apple Pay, and Google Pay. Manage your cards under Payment Methods.' },
    { q: 'Offer & Promo Related', sub: 'Promo codes, Weekly Farm Box savings.', a: 'Use code FRESH10 for 10% off or HARVEST15 for 15% off in your Cart before checkout.' },
  ];

  return (
    <div className="screen-scroll animate-fade" style={{ background: '#FFFFFF', padding: '18px 18px 110px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={() => navigate('account', { tab: 'account' })}
            style={{ width: 34, height: 34, borderRadius: '50%', background: '#F4F7F2', border: '1px solid #DCE3D8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ArrowLeft size={16} color="#1B2E12" />
          </button>
          <h1 className="font-serif" style={{ fontSize: 21, color: 'var(--field-green)' }}>Help & support</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setChatOpen(true)}
            style={{
              height: 36,
              padding: '0 12px',
              borderRadius: 18,
              background: 'var(--leaf-green)',
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <MessageSquare size={14} /> Help
          </button>
          <a
            href="tel:5194107656"
            aria-label="Call Support"
            style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--leaf-green-light)', color: 'var(--leaf-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Phone size={17} />
          </a>
        </div>
      </div>

      {/* Visit & Contact Us */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border-light)', padding: 16, boxShadow: 'var(--shadow-sm)', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, paddingBottom: 12, borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--leaf-green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <MapPin size={16} color="#4C8C2B" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--field-green)' }}>Kozicki Produce Farm</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
              1151 Conc. 5 Townsend, RR# 1 Waterford ON N0E 1Y0
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {[
            { name: 'Joe Kozicki', email: 'joe@kozickiproduce.com', phone: '226-931-0212' },
            { name: 'Mark Kozicki', email: 'mark@kozickiproduce.com', phone: '519-410-7638' },
            { name: 'Jon Kozicki', email: 'jon@kozickiproduce.com', phone: '519-410-9299' },
          ].map((c, idx) => (
            <div
              key={c.email}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: idx > 0 ? 10 : 0,
                borderTop: idx > 0 ? '1px solid var(--border-light)' : 'none',
              }}
            >
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--field-green)' }}>{c.name}</div>
                <a href={`mailto:${c.email}`} style={{ fontSize: 12, color: 'var(--leaf-green)', textDecoration: 'none' }}>
                  {c.email}
                </a>
              </div>
              <a
                href={`tel:${c.phone.replace(/-/g, '')}`}
                style={{
                  background: '#F4F7F2',
                  color: 'var(--field-green)',
                  padding: '6px 10px',
                  borderRadius: 10,
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  textDecoration: 'none',
                }}
              >
                <Phone size={12} color="#4C8C2B" /> {c.phone}
              </a>
            </div>
          ))}
        </div>
      </div>

      <h2 className="font-serif" style={{ fontSize: 18, color: 'var(--field-green)', marginBottom: 10 }}>FAQs</h2>
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        {faqs.map((f, i) => (
          <div key={f.q} style={{ borderTop: i > 0 ? '1px solid var(--border-light)' : 'none' }}>
            <button
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              style={{ width: '100%', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left' }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>{f.q}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{f.sub}</div>
              </div>
              <ChevronRight size={16} color="#8B9685" style={{ transform: openFaq === i ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }} />
            </button>
            {openFaq === i && (
              <div style={{ padding: '0 16px 14px', fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{f.a}</div>
            )}
          </div>
        ))}
      </div>

      {/* Instamart / Flipkart Minutes-Style Live Support Chat */}
      {chatOpen && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 90,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ background: 'linear-gradient(135deg, #1B2E12 0%, #3B7020 100%)', padding: '16px 18px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>
                  KP
                </div>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>Kozicki Farm Support</div>
                  <div style={{ fontSize: 11.5, color: '#E3B52B' }}>● Online • Replies in ~1 min</div>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ color: '#fff', padding: 4 }}>
                <X size={18} />
              </button>
            </div>

            <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10, background: '#F8FAF7' }}>
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '80%',
                    background: m.from === 'user' ? 'var(--leaf-green)' : '#FFFFFF',
                    color: m.from === 'user' ? '#FFFFFF' : 'var(--field-green)',
                    padding: '10px 13px',
                    borderRadius: m.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    fontSize: 13,
                    lineHeight: 1.45,
                    border: m.from === 'user' ? 'none' : '1px solid #EAEDE8',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                  }}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="no-scrollbar" style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '8px 14px', background: '#fff', borderTop: '1px solid #EAEDE8' }}>
              {['Where is my order?', 'Missing / damaged item', 'Change delivery slot'].map((q) => (
                <button
                  key={q}
                  onClick={() => sendChat(q)}
                  style={{
                    whiteSpace: 'nowrap',
                    padding: '6px 11px',
                    borderRadius: 16,
                    background: '#F4F7F2',
                    color: 'var(--leaf-green)',
                    fontSize: 11.5,
                    fontWeight: 700,
                    border: '1px solid #DCE3D8',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChat(chatInput);
              }}
              style={{ display: 'flex', gap: 8, padding: '10px 14px 96px', background: '#fff', borderTop: '1px solid #EAEDE8' }}
            >
              <input
                type="text"
                placeholder="Type your message..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                style={{ flex: 1, padding: '10px 14px', borderRadius: 20, border: '1px solid #DCE3D8', fontSize: 13.5 }}
              />
              <button
                type="submit"
                style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--leaf-green)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function SavedAddressesScreen() {
  const { addresses, addAddress, selectedAddress, setSelectedAddress, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [street, setStreet] = useState('');

  const filtered = addresses.filter(
    (a) => a.label.toLowerCase().includes(search.toLowerCase()) || a.street.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="screen-scroll animate-fade" style={{ background: '#FFFFFF', padding: '18px 18px 110px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <button
          onClick={() => navigate('account', { tab: 'account' })}
          style={{ width: 34, height: 34, borderRadius: '50%', background: '#F4F7F2', border: '1px solid #DCE3D8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ArrowLeft size={16} color="#1B2E12" />
        </button>
        <h1 className="font-serif" style={{ fontSize: 20, color: 'var(--field-green)' }}>Saved Addresses</h1>
      </div>

      <input
        type="text"
        placeholder="Search for location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '11px 14px', borderRadius: 14, border: '1px solid var(--border-light)', fontSize: 13.5, marginBottom: 10 }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '14px 0 10px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Saved addresses</span>
        <button onClick={() => setAdding(!adding)} style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--leaf-green)' }}>
          + ADD NEW ADDRESS
        </button>
      </div>

      {adding && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!street.trim()) return;
            addAddress(label, street);
            setLabel('');
            setStreet('');
            setAdding(false);
          }}
          style={{ background: '#F4F7F2', padding: 12, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}
        >
          <input type="text" placeholder="Label (e.g., Home, Office)" value={label} onChange={(e) => setLabel(e.target.value)} style={{ padding: '9px 11px', borderRadius: 10, border: '1px solid #DCE3D8', fontSize: 13 }} />
          <input type="text" placeholder="Street Address, Waterford ON" value={street} onChange={(e) => setStreet(e.target.value)} required style={{ padding: '9px 11px', borderRadius: 10, border: '1px solid #DCE3D8', fontSize: 13 }} />
          <button type="submit" style={{ background: 'var(--leaf-green)', color: '#fff', padding: '9px', borderRadius: 10, fontSize: 13, fontWeight: 700 }}>Save Address</button>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((a) => {
          const isSel = a.id === selectedAddress.id;
          return (
            <button
              key={a.id}
              onClick={() => setSelectedAddress(a)}
              style={{
                textAlign: 'left',
                background: '#fff',
                borderRadius: 16,
                padding: 14,
                border: isSel ? '1.8px solid var(--leaf-green)' : '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--leaf-green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MapPin size={18} color="#4C8C2B" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>{a.label}</span>
                  {isSel && <span style={{ fontSize: 10, fontWeight: 700, background: 'var(--leaf-green-light)', color: 'var(--leaf-green)', padding: '2px 7px', borderRadius: 8 }}>SELECTED</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{a.street}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ManagePaymentsScreen() {
  const { navigate } = useApp();
  const [cards, setCards] = useState([{ id: 'c1', brand: 'Visa', last4: '4242', exp: '08/28' }]);
  const [adding, setAdding] = useState(false);
  const [cardNum, setCardNum] = useState('');
  const [wallets, setWallets] = useState({ apple: true, google: false });

  return (
    <div className="screen-scroll animate-fade" style={{ background: '#FFFFFF', padding: '18px 18px 110px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <button
          onClick={() => navigate('account', { tab: 'account' })}
          style={{ width: 34, height: 34, borderRadius: '50%', background: '#F4F7F2', border: '1px solid #DCE3D8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ArrowLeft size={16} color="#1B2E12" />
        </button>
        <h1 className="font-serif" style={{ fontSize: 20, color: 'var(--field-green)' }}>Manage Payments</h1>
      </div>

      {/* CARDS */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border-light)', padding: 16, marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.06em' }}>SAVED CARDS</span>
          <button onClick={() => setAdding(!adding)} style={{ fontSize: 12, fontWeight: 700, color: 'var(--leaf-green)' }}>+ Add Card</button>
        </div>

        {adding && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const clean = cardNum.replace(/\D/g, '').slice(-4) || '1234';
              setCards((prev) => [...prev, { id: `c-${Date.now()}`, brand: 'Card', last4: clean, exp: '12/29' }]);
              setCardNum('');
              setAdding(false);
            }}
            style={{ display: 'flex', gap: 8, marginBottom: 12 }}
          >
            <input type="text" placeholder="Card number (16 digits)" value={cardNum} onChange={(e) => setCardNum(e.target.value)} required style={{ flex: 1, padding: '9px 11px', borderRadius: 10, border: '1px solid #DCE3D8', fontSize: 13 }} />
            <button type="submit" style={{ background: 'var(--leaf-green)', color: '#fff', padding: '0 14px', borderRadius: 10, fontSize: 12.5, fontWeight: 700 }}>Save</button>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {cards.map((c) => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CreditCard size={18} color="#4C8C2B" />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--field-green)' }}>{c.brand} •••• {c.last4}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Expires {c.exp}</div>
                </div>
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--leaf-green)' }}>Default</span>
            </div>
          ))}
        </div>
      </div>

      {/* WALLETS (No UPI) */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border-light)', padding: 16 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.06em', marginBottom: 12 }}>DIGITAL WALLETS</div>
        {[
          { key: 'apple', name: 'Apple Pay' },
          { key: 'google', name: 'Google Pay' },
        ].map((w, i) => (
          <div key={w.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderTop: i > 0 ? '1px solid var(--border-light)' : 'none' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>{w.name}</span>
            <button
              onClick={() => setWallets((prev) => ({ ...prev, [w.key]: !prev[w.key] }))}
              style={{ fontSize: 13, fontWeight: 700, color: wallets[w.key] ? 'var(--text-muted)' : 'var(--leaf-green)' }}
            >
              {wallets[w.key] ? 'Linked' : 'Link'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HarvestRewardsScreen() {
  const { user, navigate } = useApp();
  const streakDays = 5;

  return (
    <div className="screen-scroll animate-fade" style={{ background: '#FFFFFF', padding: '18px 18px 110px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <button
          onClick={() => navigate('account', { tab: 'account' })}
          style={{ width: 34, height: 34, borderRadius: '50%', background: '#F4F7F2', border: '1px solid #DCE3D8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ArrowLeft size={16} color="#1B2E12" />
        </button>
        <h1 className="font-serif" style={{ fontSize: 21, color: 'var(--field-green)' }}>Harvest Rewards</h1>
      </div>

      {/* Premium Dark Green Reward Card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1B2E12 0%, #3B7020 100%)',
          borderRadius: 22,
          padding: 20,
          color: '#fff',
          boxShadow: 'var(--shadow-md)',
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#E3B52B', letterSpacing: '0.08em' }}>
            7-DAY FRESH STREAK
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, background: 'rgba(255,255,255,0.16)', padding: '4px 10px', borderRadius: 12 }}>
            {user.points} pts
          </span>
        </div>
        <div className="font-serif" style={{ fontSize: 26, marginTop: 10 }}>
          Earn $20.00 CAD
        </div>
        <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)', marginTop: 4, lineHeight: 1.45 }}>
          Order vegetables continuously for 7 days &amp; get $20 credited—100% usable on your next order.
        </p>
      </div>

      {/* 7-Day Streak Tracker */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--border-light)', padding: 16, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--field-green)' }}>Your Progress</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--leaf-green)' }}>{streakDays} / 7 Days</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {[1, 2, 3, 4, 5, 6, 7].map((day) => {
            const done = day <= streakDays;
            const isReward = day === 7;
            return (
              <div key={day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: done ? 'var(--leaf-green)' : isReward ? 'var(--harvest-gold-soft)' : '#F4F7F2',
                    border: isReward && !done ? '1.5px solid #E3B52B' : '1px solid #EAEDE8',
                    color: done ? '#fff' : isReward ? '#9C740C' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  {done ? <Check size={15} strokeWidth={3} /> : isReward ? '$20' : day}
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)' }}>D{day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* How It Works */}
      <div style={{ background: '#F4F7F2', borderRadius: 18, padding: 16, marginBottom: 18 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--field-green)', marginBottom: 8 }}>How it works</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          1. Order fresh vegetables 7 days in a row.<br />
          2. $20.00 CAD is automatically credited to your account.<br />
          3. Use the full $20.00 on your very next farm order.
        </div>
      </div>

      <button
        onClick={() => navigate('shop', { tab: 'shop', category: 'Vegetables' })}
        style={{
          width: '100%',
          background: 'var(--leaf-green)',
          color: '#fff',
          padding: '15px',
          borderRadius: 16,
          fontSize: 15,
          fontWeight: 700,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        Order Fresh Vegetables
      </button>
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
          padding: '18px 20px 24px',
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
