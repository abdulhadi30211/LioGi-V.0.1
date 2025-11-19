import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AuthPage } from './pages/AuthPage';
import { AccountPage } from './pages/AccountPage';
import { SellerPanel } from './pages/SellerPanel';
import { AdminDashboard } from './pages/AdminDashboard';

type Page = 'home' | 'products' | 'product-detail' | 'cart' | 'checkout' | 'auth' | 'account' | 'seller' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId] = useState('sample-product-id');

  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'product-detail':
        return <ProductDetailPage productId={selectedProductId} />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'auth':
        return <AuthPage />;
      case 'account':
        return <AccountPage />;
      case 'seller':
        return <SellerPanel />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <HomePage />;
    }
  };

  const showLayout = currentPage !== 'auth';

  return (
    <div className="min-h-screen flex flex-col">
      {showLayout && <Header />}
      <main className="flex-1">{renderPage()}</main>
      {showLayout && <Footer />}

      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
        <button
          onClick={() => handleNavigation('home')}
          className="bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition text-sm font-semibold"
        >
          Home
        </button>
        <button
          onClick={() => handleNavigation('products')}
          className="bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition text-sm font-semibold"
        >
          Products
        </button>
        <button
          onClick={() => handleNavigation('cart')}
          className="bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition text-sm font-semibold"
        >
          Cart
        </button>
        <button
          onClick={() => handleNavigation('account')}
          className="bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition text-sm font-semibold"
        >
          Account
        </button>
        <button
          onClick={() => handleNavigation('seller')}
          className="bg-amber-500 text-white px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition text-sm font-semibold"
        >
          Seller
        </button>
        <button
          onClick={() => handleNavigation('admin')}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition text-sm font-semibold"
        >
          Admin
        </button>
      </div>
    </div>
  );
}

export default App;
