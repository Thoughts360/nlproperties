import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../hooks/useProperties';
import { Search, Filter, X, Loader2 } from 'lucide-react';

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { properties, loading } = useProperties();

  // Filter state
  const [filters, setFilters] = React.useState({
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || ''
  });

  const filteredProperties = properties.filter(p => {
    const matchLocation = !filters.location || p.street.toLowerCase().includes(filters.location.toLowerCase()) || p.title.toLowerCase().includes(filters.location.toLowerCase());
    const matchType = !filters.type || p.type === filters.type;
    const matchBedrooms = !filters.bedrooms || p.bedrooms >= parseInt(filters.bedrooms);
    const matchMinPrice = !filters.minPrice || p.price >= parseInt(filters.minPrice);
    const matchMaxPrice = !filters.maxPrice || p.price <= parseInt(filters.maxPrice);
    
    return matchLocation && matchType && matchBedrooms && matchMinPrice && matchMaxPrice;
  });

  const clearFilters = () => {
    setFilters({
      location: '',
      type: '',
      bedrooms: '',
      minPrice: '',
      maxPrice: ''
    });
    setSearchParams({});
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Property Listings</h1>
          <p className="text-gray-400">Explore our curated collection of premium residences.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                  <Filter size={20} className="text-gold" /> Filters
                </h2>
                <button 
                  onClick={clearFilters}
                  className="text-sm text-gold hover:text-gold-light font-bold"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Search</label>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Title or location..."
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none text-sm"
                      value={filters.location}
                      onChange={(e) => setFilters({...filters, location: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Property Type</label>
                  <select 
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none text-sm"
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
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Min Bedrooms</label>
                  <select 
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none text-sm"
                    value={filters.bedrooms}
                    onChange={(e) => setFilters({...filters, bedrooms: e.target.value})}
                  >
                    <option value="">Any</option>
                    <option value="0">Studio</option>
                    <option value="1">1+ Bed</option>
                    <option value="2">2+ Beds</option>
                    <option value="3">3+ Beds</option>
                    <option value="4">4+ Beds</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-navy uppercase tracking-wider">Min Price</label>
                    <input 
                      type="number" 
                      placeholder="Min"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none text-sm"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-navy uppercase tracking-wider">Max Price</label>
                    <input 
                      type="number" 
                      placeholder="Max"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold focus:outline-none text-sm"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:w-3/4">
            <div className="flex items-center justify-between mb-8">
              <p className="text-slate-500">
                Showing <span className="font-bold text-navy">{filteredProperties.length}</span> properties
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Sort by:</span>
                <select className="bg-transparent font-bold text-navy text-sm focus:outline-none">
                  <option>Newest First</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-gold" size={48} />
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-slate-300">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search size={32} className="text-slate-400" />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-2">No properties found</h3>
                <p className="text-slate-500 mb-8">Try adjusting your filters to find what you're looking for.</p>
                <button 
                  onClick={clearFilters}
                  className="bg-gold text-navy font-bold py-3 px-8 rounded-xl hover:bg-gold-light transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
