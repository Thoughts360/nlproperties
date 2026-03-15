import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Bed, Bath, MapPin, Phone, Mail, ChevronLeft, Share2, Heart, Star, CheckCircle2, Loader2, Send } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Property } from '../data/types';

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    async function fetchProperty() {
      if (!id) return;
      try {
        const docRef = doc(db, 'properties', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProperty({ id: docSnap.id, ...docSnap.data() } as Property);
        }
      } catch (err) {
        console.error("Error fetching property:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProperty();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="animate-spin text-gold mx-auto mb-4" size={48} />
          <p className="text-navy font-bold animate-pulse">Curating Details...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin size={32} className="text-slate-300" />
          </div>
          <h2 className="text-3xl font-bold text-navy mb-4">Asset Not Found</h2>
          <p className="text-slate-500 mb-8">The property you are looking for might have been removed or is temporarily unavailable.</p>
          <Link to="/listings" className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-2xl font-bold hover:bg-navy/90 transition-all shadow-xl">
            <ChevronLeft size={20} /> Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero Section with Image Gallery */}
      <div className="relative h-[60vh] md:h-[75vh] overflow-hidden">
        <img 
          src={property.images[activeImage]} 
          alt={property.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
        
        <div className="absolute top-8 left-4 right-4 md:left-8 md:right-8 flex justify-between items-center z-20">
          <Link to="/listings" className="bg-white/10 backdrop-blur-md text-white p-3 rounded-2xl hover:bg-white/20 transition-all border border-white/10">
            <ChevronLeft size={24} />
          </Link>
          <div className="flex gap-3">
            <button className="bg-white/10 backdrop-blur-md text-white p-3 rounded-2xl hover:bg-white/20 transition-all border border-white/10">
              <Share2 size={24} />
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white p-3 rounded-2xl hover:bg-white/20 transition-all border border-white/10">
              <Heart size={24} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-4 right-4 md:left-8 md:right-8 z-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-gold text-navy px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                {property.type}
              </span>
              {property.featured && (
                <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/20 flex items-center gap-1.5">
                  <Star size={12} className="fill-white" /> Featured Asset
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4 max-w-3xl">
              {property.title}
            </h1>
            <div className="flex items-center text-gray-300 text-lg">
              <MapPin size={20} className="mr-2 text-gold" />
              {property.street}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Stats */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 grid grid-cols-3 gap-8">
              <div className="text-center border-r border-slate-50">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Bed size={24} className="text-navy" />
                </div>
                <p className="text-2xl font-bold text-navy">{property.bedrooms}</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Bedrooms</p>
              </div>
              <div className="text-center border-r border-slate-50">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Bath size={24} className="text-navy" />
                </div>
                <p className="text-2xl font-bold text-navy">{property.bathrooms}</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Bathrooms</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <MapPin size={24} className="text-navy" />
                </div>
                <p className="text-2xl font-bold text-navy">{property.type}</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Asset Type</p>
              </div>
            </div>

            {/* Thumbnails */}
            {property.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {property.images.map((img, index) => (
                  <button 
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`relative w-32 h-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${activeImage === index ? 'border-gold shadow-lg scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt={`View ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h2 className="text-2xl font-bold text-navy mb-6 tracking-tight">Executive Summary</h2>
              <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                {property.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 pt-12 border-t border-slate-50">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                    <CheckCircle2 size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">Luxury Amenities</h4>
                    <p className="text-sm text-slate-500">Premium finishes and high-end appliances throughout.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                    <CheckCircle2 size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">Prime Location</h4>
                    <p className="text-sm text-slate-500">Situated in the most sought-after neighborhoods.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Pricing & Contact */}
          <div className="space-y-8">
            <div className="bg-navy p-10 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10">
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">Monthly Investment</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-bold text-gold">${property.price.toLocaleString()}</span>
                  <span className="text-gray-400">/mo</span>
                </div>
                
                <div className="space-y-4 mb-10">
                  <div className="flex items-center justify-between text-sm py-3 border-b border-white/10">
                    <span className="text-gray-400">Security Deposit</span>
                    <span className="font-bold text-white">$2,500</span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-3 border-b border-white/10">
                    <span className="text-gray-400">Lease Term</span>
                    <span className="font-bold text-white">12 Months</span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-3">
                    <span className="text-gray-400">Availability</span>
                    <span className="font-bold text-emerald-400">Immediate</span>
                  </div>
                </div>

                <button className="w-full bg-gold text-navy font-bold py-5 rounded-2xl hover:bg-gold-light transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3">
                  Schedule Private Viewing
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h3 className="text-xl font-bold text-navy mb-8 tracking-tight">Inquire About Asset</h3>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="I am interested in this property..."
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full bg-navy text-white font-bold py-5 rounded-2xl hover:bg-navy/90 transition-all flex items-center justify-center gap-3">
                  <Send size={18} className="text-gold" /> Send Inquiry
                </button>
              </form>
              
              <div className="mt-10 pt-10 border-t border-slate-50 space-y-4">
                <a href="tel:+1234567890" className="flex items-center gap-4 text-slate-600 hover:text-navy transition-colors group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Phone size={18} className="text-navy" />
                  </div>
                  <span className="font-medium">+1 (234) 567-890</span>
                </a>
                <a href="mailto:info@nlorealestate.com" className="flex items-center gap-4 text-slate-600 hover:text-navy transition-colors group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Mail size={18} className="text-navy" />
                  </div>
                  <span className="font-medium">info@nlorealestate.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
