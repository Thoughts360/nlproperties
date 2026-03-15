import { Shield, Star, Users, Building2, Trophy, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-navy text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
            Redefining <span className="text-gold">Luxury Living</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            NLO Real Estate is Minneapolis's premier boutique agency, 
            dedicated to connecting discerning clients with extraordinary properties.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 translate-x-1/4"></div>
      </div>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-gold font-bold uppercase tracking-widest text-sm">Our Story</h2>
            <h3 className="text-4xl font-bold text-navy">A Legacy of Excellence in the Twin Cities</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded in 2010, NLO Real Estate began with a simple vision: to provide a more personalized, 
              sophisticated approach to property management and sales. Today, we are proud to manage 
              some of the most iconic residential buildings in Minneapolis.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Our team combines deep local knowledge with a global perspective on luxury design and service, 
              ensuring that every property we represent is showcased to its full potential.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <p className="text-4xl font-bold text-navy">15+</p>
                <p className="text-slate-500 font-medium">Years of Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-navy">500+</p>
                <p className="text-slate-500 font-medium">Properties Managed</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
              alt="Our Office" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-navy font-bold">
                  <Trophy size={24} />
                </div>
                <div>
                  <p className="font-bold text-navy">Best Luxury Agency</p>
                  <p className="text-xs text-slate-400">2024 Real Estate Awards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Our Values</h2>
            <h3 className="text-4xl font-bold">What Drives Us</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Shield size={40} className="text-gold" />, title: 'Integrity', desc: 'We believe in absolute transparency and honesty in every transaction.' },
              { icon: <Heart size={40} className="text-gold" />, title: 'Passion', desc: 'We love what we do, and it shows in the care we take with every property.' },
              { icon: <Star size={40} className="text-gold" />, title: 'Innovation', desc: 'We leverage the latest technology to provide a seamless experience.' }
            ].map((value, i) => (
              <div key={i} className="bg-white/5 p-10 rounded-3xl border border-white/10 text-center space-y-6">
                <div className="flex justify-center">{value.icon}</div>
                <h4 className="text-2xl font-bold">{value.title}</h4>
                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
