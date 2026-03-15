import React from 'react';
import { Search, MapPin, Home, Bed, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();
  const [filters, setFilters] = React.useState({
    location: '',
    type: '',
    bedrooms: '',
    minPrice: '',
    maxPrice: ''
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(filters);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1920")',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-5xl w-full px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Find Your <span className="text-gold">Dream Home</span> in Minneapolis
        </h1>
        <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Luxury apartments, penthouses, and lofts tailored to your lifestyle. 
          Experience the pinnacle of urban living with NLO Real Estate.
        </p>

        {/* Search Filter Box */}
        <form 
          onSubmit={handleSearch}
          className="bg-white p-6 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-5 gap-4 items-end text-left"
        >
          <div className="space-y-2">
            <label className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1">
              <MapPin size={14} className="text-gold" /> Location
            </label>
            <input 
              type="text" 
              placeholder="City or ZIP"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1">
              <Home size={14} className="text-gold" /> Type
            </label>
            <select 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none"
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
            >
              <option value="">All Types</option>
              <option value="Apartment">Apartment</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Loft">Loft</option>
              <option value="Studio">Studio</option>
              <option value="House">House</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1">
              <Bed size={14} className="text-gold" /> Bedrooms
            </label>
            <select 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none"
              value={filters.bedrooms}
              onChange={(e) => setFilters({...filters, bedrooms: e.target.value})}
            >
              <option value="">Any</option>
              <option value="0">Studio</option>
              <option value="1">1 Bed</option>
              <option value="2">2 Beds</option>
              <option value="3">3 Beds</option>
              <option value="4">4+ Beds</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1">
              <DollarSign size={14} className="text-gold" /> Max Price
            </label>
            <input 
              type="number" 
              placeholder="Max Price"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none"
              value={filters.maxPrice}
              onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="bg-gold hover:bg-gold-light text-navy font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-gold/20"
          >
            <Search size={20} /> Search
          </button>
        </form>
      </div>
    </div>
  );
}
