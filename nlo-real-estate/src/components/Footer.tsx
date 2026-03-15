import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <span className="text-navy font-bold text-xl">N</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                NLO <span className="text-gold">REAL ESTATE</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Leading the way in luxury real estate across Minneapolis. 
              We connect you with the most exclusive properties in the city.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-gold uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/listings" className="text-gray-400 hover:text-white transition-colors">All Listings</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-white transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-gold uppercase tracking-widest">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Management</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Luxury Rentals</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Real Estate Consulting</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Investment Properties</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-gold uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-gold shrink-0" />
                <span className="text-gray-400">123 Luxury Way, Suite 500<br />Minneapolis, MN 55401</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-gold shrink-0" />
                <span className="text-gray-400">(612) 555-0123</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-gold shrink-0" />
                <span className="text-gray-400">info@nlorealestate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 NLO Real Estate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
