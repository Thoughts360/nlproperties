import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Whether you're looking for a new home or need professional property management, 
            our team is here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="text-gold" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-1">Call Us</h3>
                <p className="text-slate-500">(612) 555-0123</p>
                <p className="text-xs text-slate-400 mt-1">Mon-Fri, 9am - 6pm</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="text-gold" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-1">Email Us</h3>
                <p className="text-slate-500">info@nlorealestate.com</p>
                <p className="text-xs text-slate-400 mt-1">We reply within 24 hours</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="text-gold" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-1">Visit Us</h3>
                <p className="text-slate-500">123 Luxury Way, Suite 500<br />Minneapolis, MN 55401</p>
              </div>
            </div>

            <div className="bg-navy text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Clock className="text-gold" /> Office Hours
              </h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 6:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 4:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span> <span>Closed</span></div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-3xl font-bold text-navy mb-8">Send us a Message</h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">First Name</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Last Name</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Email Address</label>
                  <input type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Phone Number</label>
                  <input type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold focus:outline-none" />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Subject</label>
                  <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold focus:outline-none">
                    <option>General Inquiry</option>
                    <option>Property Viewing</option>
                    <option>Property Management</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">Message</label>
                  <textarea rows={6} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold focus:outline-none"></textarea>
                </div>
                <div className="col-span-2">
                  <button className="bg-gold text-navy font-bold py-4 px-10 rounded-xl hover:bg-gold-light transition-all flex items-center gap-2 shadow-lg shadow-gold/20">
                    Send Message <Send size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
