import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { SplashScreen, OnboardingScreen, LoginScreen } from './screens/SplashOnboarding';
import { HomeScreen } from './screens/HomeScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { CartScreen, CheckoutScreen, OrderConfirmationScreen } from './screens/CartCheckoutScreens';
import { OrderTrackingScreen, OrderHistoryScreen } from './screens/OrderScreens';
import { AccountScreen, OurFarmScreen, HelpSupportScreen, SavedAddressesScreen, ManagePaymentsScreen, HarvestRewardsScreen } from './screens/AccountFarmScreens';

const HIDE_NAV_SCREENS = ['splash', 'onboarding', 'login', 'checkout', 'confirmation'];

function AppShell() {
  const { screen } = useApp();
  const showNav = !HIDE_NAV_SCREENS.includes(screen);

  return (
    <div className="app-shell">
      <Toast />
      {screen === 'splash' && <SplashScreen />}
      {screen === 'onboarding' && <OnboardingScreen />}
      {screen === 'login' && <LoginScreen />}
      {screen === 'home' && <HomeScreen />}
      {screen === 'shop' && <ShopScreen />}
      {screen === 'detail' && <ProductDetailScreen />}
      {screen === 'cart' && <CartScreen />}
      {screen === 'checkout' && <CheckoutScreen />}
      {screen === 'confirmation' && <OrderConfirmationScreen />}
      {screen === 'tracking' && <OrderTrackingScreen />}
      {screen === 'orders' && <OrderHistoryScreen />}
      {screen === 'account' && <AccountScreen />}
      {screen === 'farm' && <OurFarmScreen />}
      {screen === 'help' && <HelpSupportScreen />}
      {screen === 'addresses' && <SavedAddressesScreen />}
      {screen === 'payments' && <ManagePaymentsScreen />}
      {screen === 'rewards' && <HarvestRewardsScreen />}
      {showNav && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
