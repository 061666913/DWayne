import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { motion } from 'motion/react';
import { Ticket, Clock, Users } from 'lucide-react';

interface Experience {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  type: 'tasting' | 'event' | 'deposit';
  category: string;
  location: string;
}

export default function ExperienceList({ 
  onSelect, 
  filterCategory, 
  searchTerm 
}: { 
  onSelect: (exp: Experience) => void;
  filterCategory: string;
  searchTerm: string;
}) {
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'experiences'));
    return onSnapshot(q, (snapshot) => {
      const exps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Experience));
      setExperiences(exps);
    });
  }, []);

  const filteredExperiences = experiences.filter(exp => {
    const matchesCategory = filterCategory === 'All' || exp.category === filterCategory;
    const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          exp.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {filteredExperiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group cursor-pointer"
            onClick={() => onSelect(exp)}
          >
            <div className="aspect-[16/10] overflow-hidden rounded-lg mb-6 relative">
              <img
                src={exp.imageUrl || `https://picsum.photos/seed/${exp.id}/800/500`}
                alt={exp.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                  {exp.type}
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-medium text-white group-hover:text-orange-500 transition-colors">
                  {exp.title}
                </h3>
                <span className="font-mono text-lg">${exp.price}</span>
              </div>
              <p className="text-sm text-white/40 font-medium uppercase tracking-widest">
                {exp.location} • {exp.category}
              </p>
              <p className="text-sm text-white/60 line-clamp-2 leading-relaxed pt-2">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {filteredExperiences.length === 0 && (
        <div className="text-center py-40">
          <p className="text-white/40 italic">No experiences found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
