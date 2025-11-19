import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-4">
              LioGi Store
            </h3>
            <p className="text-gray-400 mb-4">
              Your trusted marketplace for quality products at the best prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-amber-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-400 transition">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition">Help Center</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Track Order</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Shipping Info</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About LioGi</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Sell on LioGi</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@liogi.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>123 Commerce St, Business City, BC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 LioGi Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
