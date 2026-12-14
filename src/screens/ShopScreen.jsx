import React, { useState } from 'react';
import { Search, Plus, Bell } from 'lucide-react';
import { ProduceArt } from '../components/ProduceArt';
import { PRODUCTS } from '../data/produceData';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Farm Boxes'];
const FILTERS = ['All', 'In Season', 'On Sale', 'Out of Season'];

export function ShopScreen() {
  const { shopCategory, setShopCategory, searchQuery, setSearchQuery, navigate, addToCart } = useApp();
  const [filter, setFilter] = useState('All');

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = shopCategory === 'All' || p.category === shopCategory;
    const matchSearch =
      !searchQuery.trim() ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter =
      filter === 'All' ||
      (filter === 'In Season' && p.status === 'in_season') ||
      (filter === 'On Sale' && p.sale) ||
      (filter === 'Out of Season' && p.status === 'out_of_season');
    return matchCat && matchSearch && matchFilter;
  });

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '0 18px 104px' }}>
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
          Farm Stand
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
          Freshly harvested in Waterford, Ontario
        </p>
      </div>

      {/* Search (scrolls naturally) */}
      <div
        style={{
          marginTop: 14,
          background: '#fff',
          borderRadius: 16,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          border: '1px solid var(--border-light)',
        }}
      >
        <Search size={17} color="#8B9685" />
        <input
          type="text"
          placeholder="Search produce..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ border: 'none', flex: 1, fontSize: 14, color: 'var(--field-green)' }}
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Clear
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginTop: 14 }}>
        {CATEGORIES.map((c) => {
          const active = shopCategory === c;
          return (
            <button
              key={c}
              onClick={() => setShopCategory(c)}
              style={{
                padding: '7px 14px',
                borderRadius: 20,
                fontSize: 12.5,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                background: active ? 'var(--leaf-green)' : '#fff',
                color: active ? '#fff' : 'var(--text-secondary)',
                border: active ? '1px solid var(--leaf-green)' : '1px solid var(--border-light)',
              }}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Status Filters */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 6, overflowX: 'auto', marginTop: 10 }}>
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '5px 11px',
                borderRadius: 12,
                fontSize: 11.5,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                background: active ? 'var(--field-green)' : 'transparent',
                color: active ? '#fff' : 'var(--text-muted)',
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-secondary)' }}>
          <p style={{ fontSize: 15, fontWeight: 600 }}>No produce found</p>
          <p style={{ fontSize: 13, marginTop: 4 }}>Try clearing your search or filter.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
          {filtered.map((item) => {
            const isUnavailable = item.status !== 'in_season';
            return (
              <div
                key={item.id}
                onClick={() => navigate('detail', { product: item })}
                style={{
                  background: '#fff',
                  borderRadius: 18,
                  padding: 10,
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  opacity: isUnavailable ? 0.85 : 1,
                }}
              >
                <div style={{ position: 'relative' }}>
                  <ProduceArt id={item.id} height={104} rounded={12} />
                  {item.badge && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 6,
                        left: 6,
                        background: item.sale
                          ? 'var(--tomato-red)'
                          : item.status === 'out_of_stock'
                          ? '#5A6653'
                          : item.status === 'out_of_season'
                          ? '#8B6F20'
                          : 'var(--field-green)',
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
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{item.season}</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--leaf-green)' }}>
                      ${item.price.toFixed(2)}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>/{item.unit}</span>
                  </div>

                  {item.status === 'in_season' ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(item, item.units[0], 1);
                      }}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'var(--leaf-green)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Plus size={15} />
                    </button>
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>
                      <Bell size={15} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
