import React, { useEffect, useState } from 'react';
import { ArrowRight, Phone, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

export function SplashScreen() {
  const { navigate } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => navigate('login'), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      onClick={() => navigate('login')}
      style={{
        flex: 1,
        background: 'linear-gradient(165deg, #1B2E12 0%, #2B4A1D 55%, #4C8C2B 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '64px 28px 44px',
        color: '#FFFFFF',
        cursor: 'pointer',
        position: 'relative',
      }}
    >
      <span
        style={{
          color: '#E3B52B',
          fontSize: 11.5,
          fontWeight: 700,
          letterSpacing: '0.1em',
        }}
      >
        FARM FRESH DELIVERY • EST. 1941
      </span>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: 280 }}>
        <Logo size="lg" />
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: '#FFFFFF', marginTop: 18 }}>
          Waterford, Ontario
        </p>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#E3B52B', marginTop: 4 }}>
          Three generations growing fresh produce since 1941
        </p>
      </div>

      <div style={{ width: '100%', maxWidth: 200, textAlign: 'center' }}>
        <div
          style={{
            height: 4,
            width: '100%',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: 4,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              background: '#E3B52B',
              borderRadius: 4,
              animation: 'fillBar 1.5s ease-out forwards',
            }}
          />
        </div>
        <p style={{ fontSize: 11.5, color: 'rgba(255, 255, 255, 0.75)', marginTop: 8, fontWeight: 600 }}>
          Picked fresh every morning
        </p>
      </div>
    </div>
  );
}

const SLIDES = [
  {
    title: 'Picked Fresh.\nDelivered Home.',
    desc: 'Harvested at dawn on our 400-acre Waterford family farm and brought straight to your doorstep.',
    tag: 'Norfolk County Grown',
    image: '/images/farm-box.jpg',
  },
  {
    title: 'Peak Season\nEvery Week.',
    desc: 'From sweet corn and vine-ripened tomatoes to crisp peppers—always at peak flavour.',
    tag: '100% Farm Direct',
    image: '/images/tomatoes.jpg',
  },
  {
    title: 'Three Generations\nSince 1941.',
    desc: 'Family-grown produce you can trust, packed with care and delivered same-day.',
    tag: 'Waterford, Ontario',
    image: '/images/strawberries.jpg',
  },
];

export function OnboardingScreen() {
  const { navigate } = useApp();
  const [step, setStep] = useState(0);
  const slide = SLIDES[step];

  return (
    <div
      className="animate-fade"
      style={{
        flex: 1,
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        background: '#1B2E12',
      }}
    >
      {/* Full-Screen Background Photo */}
      <img
        key={slide.image}
        src={slide.image}
        alt={slide.tag}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 35%, rgba(27,46,18,0.88) 70%, rgba(27,46,18,0.98) 100%)',
        }}
      />

      {/* Top Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '18px 20px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Logo size="sm" />
        <button
          onClick={() => navigate('login')}
          style={{
            fontSize: 12.5,
            fontWeight: 700,
            color: '#FFFFFF',
            background: 'rgba(0, 0, 0, 0.35)',
            backdropFilter: 'blur(8px)',
            padding: '6px 14px',
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.22)',
          }}
        >
          Skip
        </button>
      </div>

      {/* Bottom Content */}
      <div style={{ position: 'relative', zIndex: 2, padding: '0 22px calc(24px + env(safe-area-inset-bottom, 0px))' }}>
        <span
          style={{
            display: 'block',
            color: '#E3B52B',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          {slide.tag}
        </span>

        <h1
          className="font-serif"
          style={{ fontSize: 32, lineHeight: 1.12, color: '#FFFFFF', whiteSpace: 'pre-line' }}
        >
          {slide.title}
        </h1>
        <p style={{ fontSize: 14, lineHeight: 1.5, color: 'rgba(255,255,255,0.82)', marginTop: 10 }}>
          {slide.desc}
        </p>

        {/* Centered Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 14, marginBottom: 14 }}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              style={{
                width: i === step ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === step ? '#E3B52B' : 'rgba(255,255,255,0.3)',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>

        {/* Clean Solid Green CTA */}
        <button
          onClick={() => (step < SLIDES.length - 1 ? setStep(step + 1) : navigate('login'))}
          style={{
            width: '100%',
            background: '#4C8C2B',
            color: '#FFFFFF',
            padding: '15px 20px',
            borderRadius: 16,
            fontSize: 15.5,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
          }}
        >
          <span>{step < SLIDES.length - 1 ? 'Continue' : 'Get Started'}</span>
          <ArrowRight size={17} color="#fff" />
        </button>
      </div>
    </div>
  );
}

export function LoginScreen() {
  const { navigate, setUser } = useApp();
  const [authTab, setAuthTab] = useState('login'); // login | signup
  const [mode, setMode] = useState('phone');
  const [nameVal, setNameVal] = useState('');
  const [inputVal, setInputVal] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleContinue = (e) => {
    e.preventDefault();
    setUser((u) => ({
      ...u,
      name: authTab === 'signup' && nameVal.trim() ? nameVal.trim() : u.name,
      isGuest: false,
      phone: mode === 'phone' && inputVal ? inputVal : u.phone,
      email: mode === 'email' && inputVal ? inputVal : u.email,
    }));
    navigate('home', { tab: 'home' });
  };

  const handleGuest = () => {
    setUser((u) => ({ ...u, name: 'Guest Shopper', isGuest: true }));
    navigate('home', { tab: 'home' });
  };

  return (
    <div
      className="animate-fade"
      style={{
        flex: 1,
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* BigBasket-Style Green Top Banner */}
      <div
        style={{
          background: 'linear-gradient(145deg, #1B2E12 0%, #3B7020 100%)',
          padding: '28px 22px 46px',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo size="sm" />
        </div>
        <div>
          <div className="font-serif" style={{ fontSize: 22, fontWeight: 700 }}>
            Fresh from Waterford
          </div>
          <div style={{ fontSize: 12.5, color: 'rgba(255, 255, 255, 0.85)', marginTop: 2 }}>
            Freshly picked &amp; sent with love.
          </div>
        </div>
      </div>

      {/* Rounded White Form Sheet */}
      <div
        style={{
          flex: 1,
          background: '#FFFFFF',
          borderRadius: '28px 28px 0 0',
          marginTop: -24,
          padding: '24px 22px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 className="font-serif" style={{ fontSize: 23, color: 'var(--field-green)' }}>
              {authTab === 'login' ? 'Sign In' : 'Create Account'}
            </h1>
            <div
              style={{
                display: 'flex',
                background: '#F4F7F2',
                borderRadius: 20,
                padding: 3,
                border: '1px solid #EAEDE8',
              }}
            >
              {[
                { id: 'login', label: 'Sign In' },
                { id: 'signup', label: 'Sign Up' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAuthTab(t.id)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 17,
                    fontSize: 12,
                    fontWeight: 700,
                    background: authTab === t.id ? '#4C8C2B' : 'transparent',
                    color: authTab === t.id ? '#FFFFFF' : '#5A6653',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Phone / Email Switcher */}
          <div
            style={{
              display: 'flex',
              background: '#F4F7F2',
              borderRadius: 14,
              padding: 4,
              marginTop: 18,
              border: '1px solid #EAEDE8',
            }}
          >
            {['phone', 'email'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 11,
                  fontSize: 13,
                  fontWeight: 600,
                  background: mode === m ? '#FFFFFF' : 'transparent',
                  color: mode === m ? 'var(--field-green)' : 'var(--text-secondary)',
                  boxShadow: mode === m ? '0 2px 6px rgba(27,46,18,0.06)' : 'none',
                }}
              >
                {m === 'phone' ? 'Phone Number' : 'Email Address'}
              </button>
            ))}
          </div>

          <form onSubmit={handleContinue} style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {authTab === 'signup' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: '#FFFFFF',
                  border: '1.5px solid #EAEDE8',
                  borderRadius: 14,
                  padding: '12px 14px',
                }}
              >
                <User size={18} color="#4C8C2B" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={nameVal}
                  onChange={(e) => setNameVal(e.target.value)}
                  style={{ border: 'none', fontSize: 14.5, width: '100%', color: 'var(--field-green)' }}
                />
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: '#FFFFFF',
                border: '1.5px solid #EAEDE8',
                borderRadius: 14,
                padding: '12px 14px',
              }}
            >
              {mode === 'phone' ? <Phone size={18} color="#4C8C2B" /> : <Mail size={18} color="#4C8C2B" />}
              <input
                type={mode === 'phone' ? 'tel' : 'email'}
                placeholder={mode === 'phone' ? '(519) 555-0148' : 'you@example.com'}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                style={{ border: 'none', fontSize: 14.5, width: '100%', color: 'var(--field-green)' }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: '#FFFFFF',
                border: '1.5px solid #EAEDE8',
                borderRadius: 14,
                padding: '12px 14px',
              }}
            >
              <Lock size={18} color="#4C8C2B" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ border: 'none', fontSize: 14.5, width: '100%', color: 'var(--field-green)' }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ color: '#8B9685', display: 'flex' }}>
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                marginTop: 6,
                background: 'var(--leaf-green)',
                color: '#fff',
                padding: '14px',
                borderRadius: 14,
                fontSize: 15,
                fontWeight: 700,
                boxShadow: '0 6px 18px rgba(76, 140, 43, 0.25)',
              }}
            >
              {authTab === 'login' ? 'Continue' : 'Create Account'}
            </button>
          </form>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            type="button"
            onClick={handleGuest}
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--leaf-green)',
              padding: '8px 16px',
            }}
          >
            Browse as Guest →
          </button>
        </div>
      </div>
    </div>
  );
}
