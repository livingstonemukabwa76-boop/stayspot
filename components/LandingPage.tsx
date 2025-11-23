import React from 'react';
import { Home, Search, MapPin, CheckCircle, ArrowRight, Star, Menu, X } from 'lucide-react';
import { Property } from '../types';
import { APP_NAME } from '../constants';

interface LandingPageProps {
  onLoginClick: () => void;
  onSearch: (term: string) => void;
  featuredProperties: Property[];
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onSearch, featuredProperties }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="bg-primary-600 p-2 rounded-lg shadow-lg shadow-primary-900/20">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">STAYSPOT <span className="text-primary-600">GLOBAL</span></span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#featured" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Properties</a>
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">How it Works</a>
              <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Testimonials</a>
              <button 
                onClick={onLoginClick}
                className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl"
              >
                Sign In / Register
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#featured" onClick={() => setIsMenuOpen(false)} className="block py-3 text-base font-medium text-slate-600">Properties</a>
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="block py-3 text-base font-medium text-slate-600">How it Works</a>
              <button onClick={onLoginClick} className="w-full mt-4 bg-primary-600 text-white py-3 rounded-lg font-bold">Sign In</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-2250657d2fc5?auto=format&fit=crop&w=2000&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            Find your place in <br className="hidden md:block" />
            <span className="text-primary-600 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600">
              Kenya & Beyond
            </span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto mb-10">
            The most trusted platform for rentals, sales, and property management. 
            From Nairobi to Mombasa, we have the perfect spot for you.
          </p>

          <div className="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col md:flex-row gap-2">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
              <input 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Where do you want to live?" 
                className="w-full pl-12 pr-4 py-3 rounded-xl border-none focus:ring-0 text-slate-800 placeholder-slate-400 bg-slate-50 md:bg-transparent"
              />
            </div>
            <div className="w-px bg-slate-200 hidden md:block"></div>
            <div className="md:w-48">
              <select className="w-full h-full py-3 px-4 bg-transparent border-none focus:ring-0 text-slate-700 font-medium">
                <option>Rent</option>
                <option>Buy</option>
                <option>Short Stay</option>
              </select>
            </div>
            <button 
              onClick={handleSearchSubmit}
              className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors flex items-center justify-center"
            >
              <Search className="w-5 h-5 mr-2" />
              Search
            </button>
          </div>

          <div className="mt-12 flex justify-center gap-8 text-slate-400 grayscale opacity-70">
            {/* Mock Logistics/Partners */}
            <span className="font-bold text-xl">SAFARICOM</span>
            <span className="font-bold text-xl">EQUITY</span>
            <span className="font-bold text-xl">KCB</span>
            <span className="font-bold text-xl">AIRBNB</span>
          </div>
        </div>
      </div>

      {/* Featured Properties Preview */}
      <div id="featured" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Listings</h2>
            <p className="text-slate-500">Hand-picked properties just for you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.slice(0, 3).map((prop) => (
              <div key={prop.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer" onClick={onLoginClick}>
                <div className="relative h-64">
                  <img src={prop.imageUrl} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {prop.status}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-900 truncate pr-4">{prop.title}</h3>
                    <div className="flex items-center text-amber-400 text-sm font-bold">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      {prop.rating}
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm mb-4 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" /> {prop.city}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <p className="text-primary-600 font-bold text-lg">KES {prop.price.toLocaleString()}<span className="text-sm font-normal text-slate-400">/mo</span></p>
                    <span className="text-primary-600 text-sm font-medium flex items-center group-hover:translate-x-1 transition-transform">
                      View <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button onClick={onLoginClick} className="inline-flex items-center text-primary-600 font-bold hover:text-primary-700">
              View All Properties <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Everything you need to manage your property journey.</h2>
              <div className="space-y-6">
                {[
                  "Secure M-PESA & Bank Integration",
                  "Verified Tenants & Landlords",
                  "Automated Lease Agreements",
                  "24/7 Maintenance Support",
                  "Real-time Chat System"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-4" />
                    <span className="text-lg text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <button onClick={onLoginClick} className="mt-10 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                Get Started Today
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary-100 rounded-3xl transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059ee971?auto=format&fit=crop&w=1000&q=80" 
                alt="App Dashboard" 
                className="relative rounded-3xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-8">
             <Home className="w-6 h-6 text-primary-500" />
             <span className="text-xl font-bold">STAYSPOT GLOBAL</span>
          </div>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">Connecting people with places. The leading real estate ecosystem in Kenya.</p>
          <div className="border-t border-slate-800 pt-8 text-sm text-slate-500">
            &copy; 2024 {APP_NAME}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;