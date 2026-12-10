import React, { createContext, useContext, useState } from 'react';
import { ADDRESSES, INITIAL_ORDERS, PRODUCTS } from '../data/produceData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [screen, setScreen] = useState('splash'); // splash | onboarding | login | home | shop | detail | cart | checkout | confirmation | tracking | orders | account | farm
  const [activeTab, setActiveTab] = useState('home'); // home | shop | cart | orders | account
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [shopCategory, setShopCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState({
    name: 'Sarah Jenkins',
    phone: '+1 (519) 555-0148',
    email: 'sarah.jenkins@norfolk.ca',
    isGuest: false,
    points: 240,
  });
  const [addresses, setAddresses] = useState(ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState(ADDRESSES[0]);

  const addAddress = (label, street) => {
    const newAddr = {
      id: `addr-${Date.now()}`,
      label: label.trim() || 'New Address',
      street: street.trim(),
      inArea: true,
    };
    setAddresses((prev) => [...prev, newAddr]);
    setSelectedAddress(newAddr);
    showToast(`Added ${newAddr.label}`);
  };
  const [cart, setCart] = useState([
    {
      key: 'tomatoes-1 lb',
      productId: 'tomatoes',
      name: 'Field Tomatoes',
      unit: '1 lb',
      price: 3.49,
      qty: 2,
    },
    {
      key: 'sweet-corn-1 Dozen',
      productId: 'sweet-corn',
      name: 'Sweet Corn',
      unit: '1 Dozen',
      price: 7.50,
      qty: 1,
    },
  ]);
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeOrder, setActiveOrder] = useState(INITIAL_ORDERS[0]);
  const [notifyList, setNotifyList] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const navigate = (nextScreen, opts = {}) => {
    if (opts.tab) setActiveTab(opts.tab);
    if (opts.product) setSelectedProduct(opts.product);
    if (opts.category !== undefined) setShopCategory(opts.category);
    if (opts.order) setActiveOrder(opts.order);
    setScreen(nextScreen);
  };

  const addToCart = (product, unitObj, qty = 1) => {
    const unitLabel = unitObj?.label || product.unit;
    const unitPrice = Number((product.price * (unitObj?.multiplier || 1)).toFixed(2));
    const key = `${product.id}-${unitLabel}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { key, productId: product.id, name: product.name, unit: unitLabel, price: unitPrice, qty }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const applyPromo = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'FRESH10') {
      setPromoCode(clean);
      setDiscountRate(0.1);
      showToast('FRESH10 applied — 10% off!');
      return true;
    }
    if (clean === 'HARVEST15') {
      setPromoCode(clean);
      setDiscountRate(0.15);
      showToast('HARVEST15 applied — 15% off!');
      return true;
    }
    showToast('Invalid code. Try FRESH10');
    return false;
  };

  const placeOrder = ({ slot }) => {
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = subtotal * discountRate;
    const deliveryFee = subtotal >= 35 ? 0 : 4.99;
    const tax = (subtotal - discount + deliveryFee) * 0.13;
    const total = Number((subtotal - discount + deliveryFee + tax).toFixed(2));

    const newOrder = {
      id: `KP-${Math.floor(4830 + Math.random() * 90)}`,
      date: 'Today',
      status: 'Out for Delivery',
      stageIndex: 3,
      total,
      address: selectedAddress.street,
      slot,
      items: cart.map((c) => ({ ...c })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setCart([]);
    setPromoCode('');
    setDiscountRate(0);
    navigate('confirmation', { tab: 'orders' });
  };

  const reorder = (order) => {
    order.items.forEach((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      if (prod && prod.status === 'in_season') {
        addToCart(prod, { label: item.unit, multiplier: item.price / prod.price }, item.qty);
      }
    });
    navigate('cart', { tab: 'cart' });
  };

  const toggleNotify = (productId) => {
    setNotifyList((prev) =>
      prev.includes(productId) ? prev : [...prev, productId]
    );
    showToast("We'll notify you when it's back in season!");
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AppContext.Provider
      value={{
        screen,
        activeTab,
        navigate,
        selectedProduct,
        shopCategory,
        setShopCategory,
        searchQuery,
        setSearchQuery,
        user,
        setUser,
        addresses,
        addAddress,
        selectedAddress,
        setSelectedAddress,
        cart,
        cartCount,
        addToCart,
        updateCartQty,
        promoCode,
        discountRate,
        applyPromo,
        orders,
        activeOrder,
        setActiveOrder,
        placeOrder,
        reorder,
        notifyList,
        toggleNotify,
        toast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
