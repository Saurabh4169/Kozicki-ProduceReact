import React, { useState } from 'react';
import { MapPin, Search, ArrowRight, Plus, ChevronRight, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';
import { ProduceArt } from '../components/ProduceArt';
import { PRODUCTS } from '../data/produceData';
import { useApp } from '../context/AppContext';

const HOME_TABS = ['Vegetables', 'Fruits', 'Farm Boxes'];

export function HomeScreen() {
  const { navigate, selectedAddress, setSelectedAddress, searchQuery, setSearchQuery, addToCart } = useApp();
  const [segment, setSegment] = useState('Vegetables');
  const [locating, setLocating] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleFetchLocation = () => {
    if (locating) return;
    setLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setSelectedAddress({
            id: 'addr-gps',
            label: 'Current Location',
            street: `GPS (${latitude.toFixed(3)}, ${longitude.toFixed(3)}) • Waterford Area`,
            inArea: true,
          });
          setLocating(false);
        },
        () => {
          setSelectedAddress({
            id: 'addr-gps',
            label: 'Current Location',
            street: 'Waterford, ON (Detected)',
            inArea: true,
          });
          setLocating(false);
        },
        { timeout: 4000 }
      );
    } else {
      setLocating(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('shop', { tab: 'shop', category: 'All' });
  };

  const buyAgainItems = PRODUCTS.filter((p) => p.buyAgain).slice(0, 2);
  const inSeasonItems = PRODUCTS.filter(
    (p) => p.status === 'in_season' && (segment === 'Farm Boxes' ? p.category === 'Farm Boxes' : p.category === segment)
  );

  return (
    <div
      className="screen-scroll animate-fade"
      style={{ background: '#fff' }}
      onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 135)}
    >
      {/* Hero Section with Background Video */}
      <div
        style={{
          background: '#1B2E12',
          padding: '24px 20px 72px',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <video
          src="/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
        />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo light size="sm" />
          <button
            onClick={handleFetchLocation}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: 'rgba(0, 0, 0, 0.33)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              padding: '7px 12px',
              borderRadius: 20,
              color: '#FFFFFF',
              fontSize: 12,
              fontWeight: 600,
              maxWidth: 175,
              boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
            }}
          >
            <MapPin size={13} color="#E3B52B" style={{ flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {locating ? 'Locating...' : selectedAddress.label}
            </span>
          </button>
        </div>

        <h1
          className="font-serif"
          style={{
            fontSize: 28,
            lineHeight: 1.15,
            marginTop: 22,
            color: '#fff',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.55), 0 1px 3px rgba(0, 0, 0, 0.45)',
          }}
        >
          Picked Fresh.
          <br />
          <span style={{ color: '#E3B52B' }}>Delivered Home.</span>
        </h1>
        <p
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            color: '#fff',
            marginTop: 6,
            textShadow: '0 1px 8px rgba(0, 0, 0, 0.65), 0 1px 2px rgba(0, 0, 0, 0.5)',
          }}
        >
          Waterford, ON • Harvested daily since 1941
        </p>
        </div>
      </div>

      {/* Sticky Uber-Style Top Search Bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 35,
          padding: scrolled ? '10px 18px' : '0 18px',
          marginTop: scrolled ? 0 : -26,
          background: scrolled ? 'rgba(255, 255, 255, 0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #EAEDE8' : 'none',
          transition: 'background 0.2s ease, padding 0.2s ease',
        }}
      >
        <form
          onSubmit={handleSearchSubmit}
          style={{
            background: '#fff',
            borderRadius: 28,
            padding: '6px 6px 6px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: scrolled ? '0 2px 10px rgba(27, 46, 18, 0.08)' : 'var(--shadow-md)',
            border: '1px solid var(--border-light)',
          }}
        >
        <Search size={18} color="#8B9685" />
        <input
          type="text"
          placeholder="Search tomatoes, sweet corn..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: 1,
            border: 'none',
            fontSize: 14,
            color: 'var(--field-green)',
            background: 'transparent',
          }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', padding: '0 4px' }}
          >
            Clear
          </button>
        )}
        <button
          type="submit"
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: 'var(--leaf-green)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowRight size={17} />
        </button>
        </form>
      </div>

      {/* Rounded White Content Sheet */}
      <div
        style={{
          background: '#fff',
          borderRadius: '28px 28px 0 0',
          marginTop: 14,
          padding: '6px 18px 20px',
        }}
      >
        {/* Segmented Tabs */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--border-light)',
            marginBottom: 16,
          }}
        >
          {HOME_TABS.map((tab) => {
            const active = segment === tab;
            return (
              <button
                key={tab}
                onClick={() => setSegment(tab)}
                style={{
                  flex: 1,
                  padding: '12px 4px',
                  fontSize: 13.5,
                  fontWeight: active ? 700 : 500,
                  color: active ? 'var(--leaf-green)' : 'var(--text-secondary)',
                  borderBottom: active ? '2.5px solid var(--leaf-green)' : '2.5px solid transparent',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Content (Vegetables / Fruits / Farm Boxes) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 className="font-serif" style={{ fontSize: 18, color: 'var(--field-green)' }}>
            {segment === 'Farm Boxes' ? 'Farm Boxes' : `Fresh ${segment}`}
          </h2>
          <button
            onClick={() => navigate('shop', { tab: 'shop', category: segment })}
            style={{ fontSize: 13, fontWeight: 600, color: 'var(--leaf-green)' }}
          >
            View all
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            marginBottom: 18,
          }}
        >
          {inSeasonItems.slice(0, 2).map((item) => (
            <div
              key={item.id}
              onClick={() => navigate('detail', { product: item })}
              style={{
                background: '#fff',
                borderRadius: 18,
                border: '1px solid var(--border-light)',
                padding: 10,
                boxShadow: 'var(--shadow-sm)',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative' }}>
                <ProduceArt id={item.id} height={100} rounded={12} />
                {item.badge && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 6,
                      left: 6,
                      background: item.sale ? 'var(--tomato-red)' : 'var(--field-green)',
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: 10,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--field-green)', marginTop: 8 }}>
                {item.name}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--leaf-green)' }}>
                  ${item.price.toFixed(2)}
                  <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)' }}>/{item.unit}</span>
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(item, item.units[0], 1);
                  }}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    background: 'var(--leaf-green)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Buy Again */}
        <div
          style={{
            background: 'var(--cream-bg)',
            borderRadius: 18,
            border: '1px solid var(--border-light)',
            padding: '6px 12px',
            marginBottom: 18,
          }}
        >
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', padding: '6px 4px 2px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Buy Again
          </div>
          {buyAgainItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => navigate('detail', { product: item })}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 4px',
                borderTop: idx > 0 ? '1px solid var(--border-light)' : 'none',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 42, height: 42 }}>
                  <ProduceArt id={item.id} height={42} rounded={10} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    ${item.price.toFixed(2)} CAD / {item.unit}
                  </div>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(item, item.units[0], 1);
                }}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'var(--leaf-green-light)',
                  color: 'var(--leaf-green)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Plus size={16} strokeWidth={2.5} />
              </button>
            </div>
          ))}
        </div>

        {/* Weekly Farm Box Banner */}
        <div
          onClick={() => navigate('detail', { product: PRODUCTS.find((p) => p.id === 'farm-box') })}
          style={{
            background: 'linear-gradient(135deg, #1B2E12 0%, #3B7020 100%)',
            borderRadius: 20,
            padding: '18px 18px',
            color: '#fff',
            marginBottom: 20,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: 'rgba(227, 181, 43, 0.2)',
              color: '#E3B52B',
              fontSize: 10.5,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 12,
              letterSpacing: '0.05em',
            }}
          >
            <Sparkles size={11} /> WEEKLY FARM BOX
          </span>
          <h3 className="font-serif" style={{ fontSize: 19, marginTop: 10 }}>
            Harvest Crate — Save 15%
          </h3>
          <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
            8–10 lbs of today’s freshest Norfolk County picks.
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: '#fff',
              color: 'var(--field-green)',
              fontSize: 12.5,
              fontWeight: 700,
              padding: '7px 14px',
              borderRadius: 20,
              marginTop: 12,
            }}
          >
            Order Box <ChevronRight size={14} />
          </div>
        </div>
        <div
          onClick={() => navigate('farm')}
          style={{
            padding: '22px 18px 110px',
            margin: '8px -18px -104px',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #EBF4E5 100%)',
            cursor: 'pointer',
          }}
        >
          <div
            className="font-serif"
            style={{
              fontSize: 22,
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#C5CCC0',
              letterSpacing: '-0.01em',
            }}
          >
            Three generations growing fresh produce
          </div>
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: '#8B9685',
              marginTop: 6,
            }}
          >
            in Ontario since 1941. 🌱
          </div>
        </div>
      </div>
    </div>
  );
}
