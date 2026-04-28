import { useState } from 'react';
import Navbar from './components/Navbar';
import ExperienceList from './components/ExperienceList';
import BookingModal from './components/BookingModal';
import Reservations from './components/Reservations';
import WaitlistModal from './components/WaitlistModal';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, ChevronDown, Calendar, Clock, Users, MapPin } from 'lucide-react';

export default function App() {
  const [selectedExp, setSelectedExp] = useState<any>(null);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Fine Dining', 'Winery', 'Bar', 'Casual', 'Pop-up'];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://picsum.photos/seed/tock/1920/1080"
              alt="Vivo Restaurant"
              className="w-full h-full object-cover opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
          </div>
          
          <div className="relative z-10 text-center px-6 max-w-5xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl font-display italic tracking-tight mb-12">
                Discover your next <br />
                <span className="text-orange-500">Vivo Experience.</span>
              </h1>
              
              {/* Multi-section Search Bar */}
              <div className="max-w-6xl mx-auto mt-12">
                <div className="bg-white rounded-full shadow-2xl flex items-center p-2 text-black text-left">
                  {/* Reservation Type */}
                  <div className="flex-1 px-6 py-2 border-r border-gray-100 cursor-pointer hover:bg-gray-50 rounded-l-full transition-colors">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Reservation type</label>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">Dine in</span>
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex-1 px-6 py-2 border-r border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Location</label>
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        placeholder="Miami, FL"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="text-sm font-semibold bg-transparent border-none outline-none w-full placeholder:text-black"
                      />
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>

                  {/* Date */}
                  <div className="flex-1 px-6 py-2 border-r border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Date</label>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">Fri, Mar 27</span>
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex-1 px-6 py-2 border-r border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Time</label>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">Now</span>
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>

                  {/* Party Size */}
                  <div className="flex-1 px-6 py-2 cursor-pointer hover:bg-gray-50 transition-colors">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Party size</label>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">2 guests</span>
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>

                  {/* Search Button */}
                  <button 
                    onClick={() => {
                      const element = document.getElementById('discover');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg ml-2"
                  >
                    <Search size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="sticky top-[72px] z-40 bg-black/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between overflow-x-auto no-scrollbar">
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white ml-8 transition-colors">
              <SlidersHorizontal size={14} />
              Filters
            </button>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experiences" className="bg-black">
          <ExperienceList 
            onSelect={setSelectedExp} 
            filterCategory={activeCategory}
            searchTerm={searchTerm}
          />
        </section>

        {/* My Reservations Section */}
        <Reservations />

        {/* Footer */}
        <footer className="bg-zinc-950 border-t border-white/5 py-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="text-3xl font-display tracking-tighter text-white uppercase italic mb-6">
                Vivo <span className="text-orange-500">Experience</span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed">
                Redefining the dining reservation through prepaid experiences and real-time floor management.
                Join the vibrant life at Vivo.
              </p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-white/60 font-bold mb-6">Locations</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li className="hover:text-white transition-colors cursor-pointer">Vivo! Bayside</li>
                <li className="hover:text-white transition-colors cursor-pointer">Vivo Italian Kitchen</li>
                <li className="hover:text-white transition-colors cursor-pointer">Vivo Rooftop</li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-white/60 font-bold mb-6">Connect</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li className="hover:text-white transition-colors cursor-pointer">Instagram</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20">
            <span>© 2026 Vivo Experience Platform</span>
            <span>Powered by Experience-First Dining</span>
          </div>
        </footer>
      </main>

      <BookingModal exp={selectedExp} onClose={() => setSelectedExp(null)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </div>
  );
}
