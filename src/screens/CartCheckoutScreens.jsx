import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, AlertTriangle, CreditCard, CheckCircle2, ArrowLeft, MapPin } from 'lucide-react';
import { ProduceArt } from '../components/ProduceArt';
import { ADDRESSES } from '../data/produceData';
import { useApp } from '../context/AppContext';

export function CartScreen() {
  const { cart, updateCartQty, promoCode, discountRate, applyPromo, navigate } = useApp();
  const [codeInput, setCodeInput] = useState(promoCode);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = subtotal * discountRate;
  const deliveryFee = subtotal >= 35 || subtotal === 0 ? 0 : 4.99;
  const tax = (subtotal - discount + deliveryFee) * 0.13;
  const total = subtotal - discount + deliveryFee + tax;

  if (cart.length === 0) {
    return (
      <div
        className="screen-scroll animate-fade"
        style={{
          background: 'var(--cream-bg)',
          padding: '56px 24px 104px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: '50%',
            background: 'var(--leaf-green-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 18,
          }}
        >
          <ShoppingBag size={36} color="#4C8C2B" />
        </div>
        <h2 className="font-serif" style={{ fontSize: 22, color: 'var(--field-green)' }}>
          Your basket is empty
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 8, maxWidth: 250 }}>
          Fill it with fresh Waterford tomatoes, sweet corn, and seasonal fruit.
        </p>
        <button
          onClick={() => navigate('shop', { tab: 'shop' })}
          style={{
            marginTop: 22,
            background: 'var(--leaf-green)',
            color: '#fff',
            padding: '13px 26px',
            borderRadius: 24,
            fontSize: 14.5,
            fontWeight: 700,
          }}
        >
          Browse Farm Stand
        </button>
      </div>
    );
  }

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
          Your Basket
        </h1>
        <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
          Free delivery on orders over $35.00 CAD
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        {cart.map((item) => (
          <div
            key={item.key}
            style={{
              background: '#fff',
              borderRadius: 18,
              padding: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid var(--border-light)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 52, height: 52 }}>
                <ProduceArt id={item.productId} height={52} rounded={12} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--field-green)' }}>{item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.unit}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--leaf-green)', marginTop: 2 }}>
                  ${(item.price * item.qty).toFixed(2)}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--cream-bg)',
                borderRadius: 12,
                padding: '5px 8px',
              }}
            >
              <button onClick={() => updateCartQty(item.key, -1)} style={{ padding: 2 }}>
                <Minus size={14} color="#1B2E12" />
              </button>
              <span style={{ fontSize: 13.5, fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{item.qty}</span>
              <button onClick={() => updateCartQty(item.key, 1)} style={{ padding: 2 }}>
                <Plus size={14} color="#1B2E12" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Promo Code */}
      <div
        style={{
          marginTop: 16,
          background: '#fff',
          borderRadius: 16,
          padding: '8px 8px 8px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          border: '1px solid var(--border-light)',
        }}
      >
        <Tag size={16} color="#4C8C2B" />
        <input
          type="text"
          placeholder="Promo code (try FRESH10)"
          value={codeInput}
          onChange={(e) => setCodeInput(e.target.value)}
          style={{ border: 'none', flex: 1, fontSize: 13.5 }}
        />
        <button
          onClick={() => applyPromo(codeInput)}
          style={{
            background: 'var(--field-green)',
            color: '#fff',
            padding: '8px 14px',
            borderRadius: 12,
            fontSize: 12.5,
            fontWeight: 700,
          }}
        >
          Apply
        </button>
      </div>

      {/* Summary */}
      <div
        style={{
          marginTop: 16,
          background: '#fff',
          borderRadius: 18,
          padding: 16,
          border: '1px solid var(--border-light)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          fontSize: 13.5,
        }}
      >
        <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
        {discount > 0 && <Row label={`Discount (${promoCode})`} value={`-$${discount.toFixed(2)}`} color="var(--leaf-green)" />}
        <Row label="Delivery Fee" value={deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`} />
        <Row label="HST (13%)" value={`$${tax.toFixed(2)}`} />
        <div style={{ height: 1, background: 'var(--border-light)', margin: '4px 0' }} />
        <Row label="Total (CAD)" value={`$${total.toFixed(2)}`} bold />
      </div>

      <button
        onClick={() => navigate('checkout')}
        style={{
          width: '100%',
          marginTop: 16,
          background: 'var(--leaf-green)',
          color: '#fff',
          padding: '15px',
          borderRadius: 16,
          fontSize: 15.5,
          fontWeight: 700,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}

function Row({ label, value, bold, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: bold ? 800 : 500, fontSize: bold ? 16 : 13.5, color: color || 'var(--field-green)' }}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export function CheckoutScreen() {
  const { addresses, addAddress, selectedAddress, setSelectedAddress, placeOrder, navigate } = useApp();
  const [slot, setSlot] = useState('Today, 2:00 PM – 4:00 PM');
  const [payment, setPayment] = useState('Card •••• 4242');
  const [addingAddr, setAddingAddr] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newStreet, setNewStreet] = useState('');

  const slots = ['Today, 2:00 PM – 4:00 PM', 'Today, 5:00 PM – 7:00 PM', 'Tomorrow, 9:00 AM – 11:00 AM'];
  const payments = ['Card •••• 4242', 'Apple Pay', 'Google Pay'];

  return (
    <div className="screen-scroll animate-fade" style={{ background: 'var(--cream-bg)', padding: '20px 18px 110px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <button
          onClick={() => navigate('cart', { tab: 'cart' })}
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
        <h1 className="font-serif" style={{ fontSize: 22, color: 'var(--field-green)' }}>
          Checkout
        </h1>
      </div>

      {/* Delivery Address */}
      <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
        Delivery Address
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {addresses.map((addr) => {
          const active = selectedAddress.id === addr.id;
          return (
            <button
              key={addr.id}
              onClick={() => setSelectedAddress(addr)}
              style={{
                textAlign: 'left',
                background: '#fff',
                borderRadius: 16,
                padding: 12,
                border: active ? '1.8px solid var(--leaf-green)' : '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <MapPin size={17} color={addr.inArea ? '#4C8C2B' : '#D9412B'} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--field-green)' }}>{addr.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{addr.street}</div>
              </div>
            </button>
          );
        })}

        {!addingAddr ? (
          <button
            type="button"
            onClick={() => setAddingAddr(true)}
            style={{
              padding: '10px 12px',
              borderRadius: 14,
              border: '1.5px dashed #4C8C2B',
              color: '#4C8C2B',
              fontSize: 13,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Plus size={15} /> Add New Address
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newStreet.trim()) return;
              addAddress(newLabel, newStreet);
              setNewLabel('');
              setNewStreet('');
              setAddingAddr(false);
            }}
            style={{
              background: '#fff',
              border: '1px solid #EAEDE8',
              borderRadius: 16,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <input
              type="text"
              placeholder="Label (e.g., Cottage, Parents)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              style={{ padding: '9px 11px', borderRadius: 10, border: '1px solid #EAEDE8', fontSize: 13 }}
            />
            <input
              type="text"
              placeholder="Street Address, Waterford ON"
              value={newStreet}
              onChange={(e) => setNewStreet(e.target.value)}
              required
              style={{ padding: '9px 11px', borderRadius: 10, border: '1px solid #EAEDE8', fontSize: 13 }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={() => setAddingAddr(false)}
                style={{ flex: 1, padding: '9px', borderRadius: 10, background: '#F4F7F2', color: '#5A6653', fontSize: 12.5, fontWeight: 600 }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ flex: 1, padding: '9px', borderRadius: 10, background: '#4C8C2B', color: '#fff', fontSize: 12.5, fontWeight: 700 }}
              >
                Save Address
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Out of Delivery Area Warning */}
      {!selectedAddress.inArea && (
        <div
          style={{
            marginTop: 12,
            background: 'var(--tomato-red-soft)',
            border: '1px solid rgba(217, 65, 43, 0.25)',
            borderRadius: 14,
            padding: 12,
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
            color: 'var(--tomato-red)',
            fontSize: 12.5,
          }}
        >
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <strong>Outside Delivery Area:</strong> We currently deliver within 35 km of Waterford, ON (Norfolk & Brant Counties). Please select a local address.
          </div>
        </div>
      )}

      {/* Time Slot */}
      <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', marginTop: 20, marginBottom: 8 }}>
        Delivery Window
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {slots.map((s) => (
          <button
            key={s}
            onClick={() => setSlot(s)}
            style={{
              textAlign: 'left',
              background: slot === s ? 'var(--leaf-green-light)' : '#fff',
              color: slot === s ? 'var(--leaf-green)' : 'var(--field-green)',
              border: slot === s ? '1.5px solid var(--leaf-green)' : '1px solid var(--border-light)',
              borderRadius: 14,
              padding: '12px 14px',
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Payment */}
      <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', marginTop: 20, marginBottom: 8 }}>
        Payment Method
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {payments.map((pm) => (
          <button
            key={pm}
            onClick={() => setPayment(pm)}
            style={{
              flex: 1,
              background: payment === pm ? 'var(--field-green)' : '#fff',
              color: payment === pm ? '#fff' : 'var(--field-green)',
              border: '1px solid var(--border-light)',
              borderRadius: 14,
              padding: '12px 8px',
              fontSize: 12.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
            }}
          >
            <CreditCard size={14} />
            {pm.split(' ')[0]}
          </button>
        ))}
      </div>

      <button
        disabled={!selectedAddress.inArea}
        onClick={() => placeOrder({ slot })}
        style={{
          width: '100%',
          marginTop: 24,
          background: selectedAddress.inArea ? 'var(--leaf-green)' : '#C8CDC4',
          color: '#fff',
          padding: '15px',
          borderRadius: 16,
          fontSize: 15.5,
          fontWeight: 700,
        }}
      >
        Place Farm Order
      </button>
    </div>
  );
}

export function OrderConfirmationScreen() {
  const { activeOrder, navigate } = useApp();

  return (
    <div
      className="screen-scroll animate-fade"
      style={{
        background: 'var(--cream-bg)',
        padding: '64px 24px 104px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: 82,
          height: 82,
          borderRadius: '50%',
          background: 'var(--leaf-green-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 18,
        }}
      >
        <CheckCircle2 size={44} color="#4C8C2B" />
      </div>
      <h1 className="font-serif" style={{ fontSize: 26, color: 'var(--field-green)' }}>
        Order Confirmed!
      </h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 8 }}>
        Order <strong>{activeOrder?.id}</strong> is scheduled for {activeOrder?.slot}.
      </p>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
        Total paid: ${activeOrder?.total.toFixed(2)} CAD
      </p>

      <button
        onClick={() => navigate('tracking', { tab: 'orders' })}
        style={{
          width: '100%',
          marginTop: 28,
          background: 'var(--leaf-green)',
          color: '#fff',
          padding: '15px',
          borderRadius: 16,
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        Track Delivery
      </button>

      <button
        onClick={() => navigate('home', { tab: 'home' })}
        style={{
          marginTop: 14,
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--leaf-green)',
        }}
      >
        Back to Home
      </button>
    </div>
  );
}
