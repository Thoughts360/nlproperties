import { Link } from 'react-router-dom';
import { Bed, Bath, MapPin, ArrowRight, Star } from 'lucide-react';
import { Property } from '../data/types';

interface PropertyCardProps {
  property: Property;
  key?: string;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-slate-100 flex flex-col h-full relative">
      {property.featured && (
        <div className="absolute top-4 left-4 z-10 bg-gold text-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
          <Star size={12} className="fill-navy" />
          Featured
        </div>
      )}
      
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-navy px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest">
          {property.type}
        </div>
        <div className="absolute bottom-4 left-4 bg-gold text-navy px-4 py-2 rounded-xl font-bold shadow-xl">
          ${property.price.toLocaleString()}<span className="text-xs font-normal">/mo</span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-navy mb-2 group-hover:text-gold transition-colors tracking-tight line-clamp-1">
          {property.title}
        </h3>
        <div className="flex items-center text-slate-400 text-sm mb-6">
          <MapPin size={14} className="mr-1 text-gold" />
          <span className="line-clamp-1">{property.street}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-8 pt-6 border-t border-slate-50">
          <div className="flex items-center gap-2 text-slate-600">
            <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center group-hover:bg-gold/10 transition-colors">
              <Bed size={16} className="text-navy" />
            </div>
            <span className="text-sm font-medium">{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center group-hover:bg-gold/10 transition-colors">
              <Bath size={16} className="text-navy" />
            </div>
            <span className="text-sm font-medium">{property.bathrooms} Baths</span>
          </div>
        </div>
        
        <Link 
          to={`/property/${property.id}`}
          className="mt-auto w-full flex items-center justify-center gap-3 bg-navy text-white py-4 rounded-2xl font-bold hover:bg-navy/90 transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98]"
        >
          View Details <ArrowRight size={18} className="text-gold" />
        </Link>
      </div>
    </div>
  );
}
