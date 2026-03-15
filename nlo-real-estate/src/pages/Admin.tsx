import React from 'react';
import { Plus, Edit, Trash2, Search, LayoutDashboard, Building, Users, TrendingUp, LogIn, LogOut, Loader2, Star, Shield, ExternalLink, DollarSign, BarChart3, MapPin, ChevronDown } from 'lucide-react';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { db, auth } from '../firebase';
import { Property } from '../data/types';
import { useProperties } from '../hooks/useProperties';
import { Link } from 'react-router-dom';

export default function Admin() {
  const { properties, loading } = useProperties();
  const [user, setUser] = React.useState<User | null>(null);
  const [authLoading, setAuthLoading] = React.useState(true);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingProperty, setEditingProperty] = React.useState<Property | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [loginEmail, setLoginEmail] = React.useState('');
  const [loginPassword, setLoginPassword] = React.useState('');
  const [loginError, setLoginError] = React.useState('');
  
  const [formData, setFormData] = React.useState({
    title: '',
    street: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    type: 'Apartment',
    description: '',
    imageUrls: [''],
    featured: false
  });

  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = React.useState(false);
  const propertyTypes = ['Apartment', 'Penthouse', 'Loft', 'Studio', 'House', 'Villa', 'Commercial'];

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const isAdmin = user?.email === 'elvischanda31@gmail.com';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
    } catch (err: any) {
      console.error("Login error:", err);
      setLoginError(err.message || "Invalid credentials. Please try again.");
    }
  };

  const handleLogout = () => signOut(auth);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return alert("Only admins can perform this action.");

    const propertyData = {
      title: formData.title,
      street: formData.street,
      price: Number(formData.price),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      type: formData.type,
      description: formData.description,
      images: formData.imageUrls.filter(url => url.trim() !== '') || ['https://images.unsplash.com/photo-1560518883-ce09059eeffa'],
      featured: formData.featured,
      updatedAt: serverTimestamp()
    };

    try {
      if (editingProperty) {
        await updateDoc(doc(db, 'properties', editingProperty.id), propertyData);
        alert('Property updated successfully!');
      } else {
        await addDoc(collection(db, 'properties'), {
          ...propertyData,
          createdAt: serverTimestamp()
        });
        alert('Property added successfully!');
      }
      resetForm();
    } catch (err) {
      console.error("Error saving property:", err);
      alert("Error saving property. Check console for details.");
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      street: '',
      price: '',
      bedrooms: '',
      bathrooms: '',
      type: 'Apartment',
      description: '',
      imageUrls: [''],
      featured: false
    });
    setEditingProperty(null);
    setIsFormOpen(false);
  };

  const handleAddImageUrl = () => {
    setFormData(prev => ({ ...prev, imageUrls: [...prev.imageUrls, ''] }));
  };

  const handleRemoveImageUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index)
    }));
  };

  const handleImageUrlChange = (index: number, value: string) => {
    const newUrls = [...formData.imageUrls];
    newUrls[index] = value;
    setFormData(prev => ({ ...prev, imageUrls: newUrls }));
  };

  const handleEdit = (property: Property) => {
    setEditingProperty(property);
    setFormData({
      title: property.title,
      street: property.street,
      price: property.price.toString(),
      bedrooms: property.bedrooms.toString(),
      bathrooms: property.bathrooms.toString(),
      type: property.type,
      description: property.description,
      imageUrls: property.images.length > 0 ? property.images : [''],
      featured: property.featured
    });
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!isAdmin) return alert("Only admins can perform this action.");
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await deleteDoc(doc(db, 'properties', id));
        alert("Property deleted.");
      } catch (err) {
        console.error("Error deleting property:", err);
      }
    }
  };

  // Filter properties based on search term
  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.street.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate stats
  const totalValue = properties.reduce((acc, p) => acc + p.price, 0);
  const avgPrice = properties.length > 0 ? Math.round(totalValue / properties.length) : 0;
  const featuredCount = properties.filter(p => p.featured).length;

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="animate-spin text-gold mx-auto mb-4" size={48} />
          <p className="text-navy font-bold animate-pulse">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent"></div>
        </div>
        
        <div className="bg-white p-12 rounded-[2rem] shadow-2xl border border-white/10 text-center max-w-md w-full relative z-10">
          <div className="w-20 h-20 bg-navy rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl rotate-3">
            <Shield size={40} className="text-gold" />
          </div>
          <h2 className="text-3xl font-bold text-navy mb-2 tracking-tighter">Admin Portal</h2>
          <p className="text-slate-500 mb-8 text-sm">
            Please enter your credentials to manage the portfolio.
          </p>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-navy uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@nlorealestate.com"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-navy uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
              />
            </div>

            {loginError && (
              <p className="text-red-500 text-xs font-medium bg-red-50 p-3 rounded-xl border border-red-100">
                {loginError}
              </p>
            )}

            <button 
              type="submit"
              className="w-full bg-navy text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-4 hover:bg-navy/90 transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98] mt-6"
            >
              <LogIn size={20} className="text-gold" /> Sign In
            </button>
          </form>

          <p className="mt-8 text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">
            Authorized Personnel Only
          </p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
        <div className="bg-white p-12 rounded-[2rem] shadow-xl border border-slate-100 text-center max-w-md w-full">
          <div className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Shield size={48} className="text-red-500" />
          </div>
          <h2 className="text-3xl font-bold text-navy mb-4">Access Denied</h2>
          <p className="text-slate-500 mb-10 leading-relaxed">
            Your account <span className="font-bold text-navy">({user.email})</span> does not have administrative privileges.
          </p>
          <button 
            onClick={handleLogout}
            className="w-full bg-slate-100 text-slate-600 font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-200 transition-all"
          >
            <LogOut size={20} /> Sign Out & Switch Account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Admin Header */}
      <div className="bg-navy text-white pt-16 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 translate-x-1/4"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center">
                  <LayoutDashboard size={24} className="text-navy" />
                </div>
                <h1 className="text-4xl font-bold tracking-tighter">
                  Executive <span className="text-gold">Dashboard</span>
                </h1>
              </div>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  {user.photoURL ? (
                    <img src={user.photoURL} className="w-8 h-8 rounded-full border-2 border-gold" alt="Admin" />
                  ) : (
                    <div className="w-8 h-8 rounded-full border-2 border-gold bg-gold/20 flex items-center justify-center text-gold font-bold text-xs">
                      {user.email?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-300">{user.displayName || user.email?.split('@')[0]}</span>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="text-xs bg-white/10 hover:bg-red-500/20 hover:text-red-400 px-4 py-2 rounded-xl flex items-center gap-2 transition-all border border-white/10"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            </div>
            
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-gold text-navy font-bold py-4 px-8 rounded-2xl flex items-center gap-3 hover:bg-gold-light transition-all shadow-2xl hover:scale-105 active:scale-95 group"
            >
              <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" /> 
              Add New Listing
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Active Listings', value: properties.length, icon: <Building className="text-gold" />, trend: '+2 this week' },
            { label: 'Featured Assets', value: featuredCount, icon: <Star className="text-gold" />, trend: 'Top tier' },
            { label: 'Portfolio Value', value: `$${(totalValue / 1000).toFixed(1)}k`, icon: <DollarSign className="text-gold" />, trend: 'Monthly rent' },
            { label: 'Avg. Rent', value: `$${avgPrice}`, icon: <BarChart3 className="text-gold" />, trend: 'Per unit' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                  {stat.icon}
                </div>
                <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-widest">
                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-navy tracking-tight">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Property List Table */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-navy tracking-tight">Property Inventory</h2>
              <p className="text-sm text-slate-400">Review and manage your real estate assets.</p>
            </div>
            
            <div className="relative w-full md:w-80">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by title, location..."
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none text-sm transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                <tr>
                  <th className="px-8 py-6">Property Asset</th>
                  <th className="px-8 py-6">Classification</th>
                  <th className="px-8 py-6">Monthly Yield</th>
                  <th className="px-8 py-6">Visibility</th>
                  <th className="px-8 py-6 text-right">Management</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center">
                      <Loader2 className="animate-spin text-gold mx-auto mb-4" size={32} />
                      <p className="text-slate-400 font-medium">Loading inventory...</p>
                    </td>
                  </tr>
                ) : filteredProperties.length > 0 ? (
                  filteredProperties.map(property => (
                    <tr key={property.id} className="hover:bg-slate-50/50 transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-5">
                          <div className="relative w-16 h-16 shrink-0 overflow-hidden rounded-2xl shadow-md">
                            <img src={property.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={property.title} />
                          </div>
                          <div>
                            <p className="font-bold text-navy text-lg tracking-tight">{property.title}</p>
                            <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                              <MapPin size={12} className="text-gold" /> {property.street}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
                          {property.type}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-lg font-bold text-navy">${property.price.toLocaleString()}</span>
                        <span className="text-[10px] text-slate-400 ml-1 font-bold">USD</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${property.featured ? 'bg-gold/10 text-gold border border-gold/20' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                          {property.featured ? <Star size={10} className="fill-gold" /> : null}
                          {property.featured ? 'Featured' : 'Standard'}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <Link 
                            to={`/property/${property.id}`}
                            className="p-3 text-slate-400 hover:text-navy hover:bg-white rounded-xl transition-all shadow-sm hover:shadow-md"
                            title="View on Site"
                          >
                            <ExternalLink size={18} />
                          </Link>
                          <button 
                            onClick={() => handleEdit(property)}
                            className="p-3 text-slate-400 hover:text-gold hover:bg-white rounded-xl transition-all shadow-sm hover:shadow-md"
                            title="Edit Listing"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(property.id)}
                            className="p-3 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm hover:shadow-md"
                            title="Delete Listing"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search size={32} className="text-slate-300" />
                      </div>
                      <h3 className="text-xl font-bold text-navy mb-2">No matching properties</h3>
                      <p className="text-slate-400">Try adjusting your search term to find what you're looking for.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-navy/90 backdrop-blur-md transition-all duration-500 flex justify-center items-start md:items-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-3xl my-auto overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col max-h-[95vh]">
            <div className="bg-navy p-8 text-white flex items-center justify-between relative overflow-hidden shrink-0">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold tracking-tighter">
                  {editingProperty ? 'Edit' : 'New'} <span className="text-gold">Listing</span>
                </h3>
                <p className="text-gray-400 text-sm mt-1">Provide the details for the property asset.</p>
              </div>
              <button 
                onClick={resetForm} 
                className="relative z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-2xl flex items-center justify-center transition-all group"
              >
                <Plus className="rotate-45 group-hover:scale-110 transition-transform" size={24} />
              </button>
            </div>
            
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              <form onSubmit={handleSubmit} className="p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Property Title</label>
                  <input 
                    type="text" name="title" required
                    placeholder="e.g. The Lily Pad Luxury Suite"
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                    value={formData.title} onChange={handleInputChange}
                  />
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Street Address</label>
                  <input 
                    type="text" name="street" required
                    placeholder="e.g. 123 Lakeside Dr, Minneapolis, MN"
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                    value={formData.street} onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Monthly Rent ($)</label>
                  <div className="relative">
                    <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="number" name="price" required
                      className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                      value={formData.price} onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="space-y-2 relative">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Asset Type</label>
                  <div 
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold flex items-center justify-between cursor-pointer transition-all"
                    onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
                  >
                    <span className="text-navy font-medium">{formData.type}</span>
                    <ChevronDown size={18} className={`text-slate-400 transition-transform ${isTypeDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  
                  {isTypeDropdownOpen && (
                    <div className="absolute z-50 top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      {propertyTypes.map((type) => (
                        <div 
                          key={type}
                          className={`px-6 py-4 text-sm font-medium cursor-pointer transition-colors ${formData.type === type ? 'bg-gold/10 text-navy' : 'text-slate-600 hover:bg-slate-50'}`}
                          onClick={() => {
                            setFormData(prev => ({ ...prev, type }));
                            setIsTypeDropdownOpen(false);
                          }}
                        >
                          {type}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Bedrooms</label>
                  <input 
                    type="number" name="bedrooms" required
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                    value={formData.bedrooms} onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Bathrooms</label>
                  <input 
                    type="number" name="bathrooms" required
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                    value={formData.bathrooms} onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-4 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Property Images (URLs)</label>
                    <button 
                      type="button"
                      onClick={handleAddImageUrl}
                      className="text-[10px] font-bold text-gold uppercase tracking-widest flex items-center gap-1 hover:text-gold-light transition-colors"
                    >
                      <Plus size={14} /> Add Another
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {formData.imageUrls.map((url, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="relative flex-1">
                          <input 
                            type="url" 
                            placeholder="https://images.unsplash.com/..."
                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all"
                            value={url} 
                            onChange={(e) => handleImageUrlChange(index, e.target.value)}
                          />
                        </div>
                        {formData.imageUrls.length > 1 && (
                          <button 
                            type="button"
                            onClick={() => handleRemoveImageUrl(index)}
                            className="w-14 h-14 bg-red-50 text-red-400 rounded-2xl flex items-center justify-center hover:bg-red-100 transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Executive Summary</label>
                  <textarea 
                    name="description" rows={4}
                    placeholder="Describe the unique features and luxury amenities..."
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-gold focus:outline-none transition-all resize-none"
                    value={formData.description} onChange={handleInputChange}
                  ></textarea>
                </div>

                <div className="md:col-span-2 flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${formData.featured ? 'bg-gold text-navy' : 'bg-slate-200 text-slate-400'}`}>
                      <Star size={20} className={formData.featured ? 'fill-navy' : ''} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy">Featured Asset</p>
                      <p className="text-xs text-slate-400">Promote this listing to the homepage</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="featured"
                      checked={formData.featured}
                      onChange={handleInputChange}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gold"></div>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button 
                  type="submit"
                  className="flex-[2] bg-navy text-white font-bold py-5 rounded-2xl hover:bg-navy/90 transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                >
                  {editingProperty ? 'Update Portfolio Asset' : 'Commit New Listing'}
                </button>
                <button 
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-slate-100 text-slate-600 font-bold py-5 rounded-2xl hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )}
  </div>
);
}
