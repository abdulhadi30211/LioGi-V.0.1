import { ShoppingCart, Heart, User, Search, Menu } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-gray-900 to-black text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <a href="/" className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              LioGi Store
            </a>

            <nav className="hidden md:flex space-x-6">
              <a href="/" className="hover:text-amber-400 transition">Home</a>
              <a href="/products" className="hover:text-amber-400 transition">Products</a>
              <a href="/categories" className="hover:text-amber-400 transition">Categories</a>
              <a href="/deals" className="hover:text-amber-400 transition">Flash Deals</a>
            </nav>
          </div>

          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="search"
                placeholder="Search for products..."
                className="w-full px-4 py-2 pr-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <Search className="absolute right-3 top-2.5 w-5 h-5 text-white/60" />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <a href="/wishlist" className="hover:text-amber-400 transition relative">
              <Heart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </a>
            <a href="/cart" className="hover:text-amber-400 transition relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </a>
            <a href="/account" className="hover:text-amber-400 transition">
              <User className="w-6 h-6" />
            </a>
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <div className="mb-4">
              <input
                type="search"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60"
              />
            </div>
            <nav className="flex flex-col space-y-2">
              <a href="/" className="py-2 hover:text-amber-400 transition">Home</a>
              <a href="/products" className="py-2 hover:text-amber-400 transition">Products</a>
              <a href="/categories" className="py-2 hover:text-amber-400 transition">Categories</a>
              <a href="/deals" className="py-2 hover:text-amber-400 transition">Flash Deals</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
