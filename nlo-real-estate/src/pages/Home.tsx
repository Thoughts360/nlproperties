import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../hooks/useProperties';
import { Shield, Star, Clock, Users, Building2, CheckCircle2, Loader2 } from 'lucide-react';

export default function Home() {
  const { properties: featuredProperties, loading } = useProperties(true);

  return (
    <div className="space-y-24 pb-24">
      <Hero />

      {/* Featured Properties Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Exclusive Selection</h2>
            <h3 className="text-4xl font-bold text-navy">Featured Apartments</h3>
          </div>
          <p className="text-slate-500 max-w-md">
            Hand-picked luxury residences that define modern living in the Twin Cities.
          </p>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-gold" size={48} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
            {featuredProperties.length === 0 && (
              <p className="col-span-full text-center text-slate-500 py-10">No featured properties available at the moment.</p>
            )}
          </div>
        )}
      </section>

      {/* Building Info Section */}
      <section className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/nlo21-8dc74.firebasestorage.app/o/h.png?alt=media&token=6b27f26d-eb43-48aa-93f1-aa0700e8d4ca" 
                alt="The Lily Pad Residences"
                className="rounded-3xl shadow-2xl relative z-10 w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold rounded-3xl -z-0 hidden lg:block"></div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h2 className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Our Signature Building</h2>
                <h3 className="text-4xl font-bold mb-6">The Lily Pad Residences</h3>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                Located in the heart of Minneapolis, The Lily Pad represents a new era of architectural excellence. 
                With sustainable design and world-class amenities, it offers more than just a home—it offers a lifestyle.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <Building2 className="text-gold" />, title: '24/7 Concierge', desc: 'Personalized service' },
                  { icon: <Star className="text-gold" />, title: 'Rooftop Pool', desc: 'Panoramic city views' },
                  { icon: <Users className="text-gold" />, title: 'Fitness Center', desc: 'State-of-the-art gear' },
                  { icon: <Clock className="text-gold" />, title: 'Smart Access', desc: 'Keyless entry system' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="p-2 bg-white/5 rounded-lg">{item.icon}</div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Why NLO Real Estate</h2>
          <h3 className="text-4xl font-bold text-navy">The Standard of Excellence</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              icon: <Shield size={40} className="text-gold" />,
              title: 'Trusted Security',
              desc: 'Your safety and privacy are our top priorities. All our properties feature advanced security systems.'
            },
            {
              icon: <Star size={40} className="text-gold" />,
              title: 'Premium Quality',
              desc: 'We only list properties that meet our rigorous standards for design, maintenance, and luxury.'
            },
            {
              icon: <CheckCircle2 size={40} className="text-gold" />,
              title: 'Expert Support',
              desc: 'Our dedicated team of real estate experts is available around the clock to assist you.'
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-center space-y-6 hover:shadow-md transition-shadow">
              <div className="flex justify-center">{item.icon}</div>
              <h4 className="text-2xl font-bold text-navy">{item.title}</h4>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
