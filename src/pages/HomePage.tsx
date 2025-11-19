import { useEffect, useState } from 'react';
import { ChevronRight, TrendingUp, Zap, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import type { Product, Category } from '../types';

export function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [flashDeals, setFlashDeals] = useState<Product[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [categoriesRes, featuredRes, trendingRes, dealsRes] = await Promise.all([
      supabase.from('categories').select('*').limit(6),
      supabase.from('products').select('*').eq('featured', true).eq('status', 'active').limit(8),
      supabase.from('products').select('*').eq('trending', true).eq('status', 'active').limit(8),
      supabase.from('products').select('*').eq('flash_deal', true).eq('status', 'active').limit(4),
    ]);

    if (categoriesRes.data) setCategories(categoriesRes.data);
    if (featuredRes.data) setFeaturedProducts(featuredRes.data);
    if (trendingRes.data) setTrendingProducts(trendingRes.data);
    if (dealsRes.data) setFlashDeals(dealsRes.data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg')] bg-cover bg-center opacity-20" />
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Welcome to <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">LioGi Store</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Discover amazing products at unbeatable prices. Shop from thousands of sellers worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/products"
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Shop Now
              </a>
              <a
                href="/deals"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
              >
                View Deals
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Shop by Category</h2>
          <a href="/categories" className="flex items-center text-amber-600 hover:text-amber-700 font-semibold">
            View All
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {flashDeals.length > 0 && (
        <section className="container mx-auto px-4 py-12 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl my-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Zap className="w-8 h-8 text-amber-600 animate-pulse" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Flash Deals</h2>
            </div>
            <a href="/deals" className="flex items-center text-amber-600 hover:text-amber-700 font-semibold">
              View All
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Tag className="w-8 h-8 text-amber-600" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Products</h2>
            </div>
            <a href="/products" className="flex items-center text-amber-600 hover:text-amber-700 font-semibold">
              View All
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {trendingProducts.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-amber-600" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Trending Now</h2>
            </div>
            <a href="/products" className="flex items-center text-amber-600 hover:text-amber-700 font-semibold">
              View All
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Quality Products</h3>
            <p className="text-gray-600">Verified sellers and authentic products guaranteed</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Quick and reliable shipping to your doorstep</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
            <p className="text-gray-600">Safe and secure payment methods</p>
          </div>
        </div>
      </section>
    </div>
  );
}
