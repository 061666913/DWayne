import { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface Reservation {
  id: string;
  experienceId: string;
  date: string;
  time: string;
  partySize: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paid: boolean;
}

export default function Reservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'reservations'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
      const res = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reservation));
      setReservations(res);
      setLoading(false);
    });
  }, []);

  if (!auth.currentUser) return null;

  return (
    <section className="bg-zinc-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-display italic text-white">My Reservations</h2>
            <div className="h-px w-20 bg-orange-500 mt-4" />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-orange-500" size={40} />
          </div>
        ) : reservations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reservations.map((res, index) => (
              <motion.div
                key={res.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    res.status === 'confirmed' ? 'bg-green-500/10 text-green-500' :
                    res.status === 'pending' ? 'bg-orange-500/10 text-orange-500' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {res.status}
                  </div>
                  {res.paid && (
                    <div className="flex items-center gap-1 text-[10px] text-green-500 font-bold uppercase tracking-widest">
                      <CheckCircle size={12} />
                      Paid
                    </div>
                  )}
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-white/80">
                    <Calendar size={18} className="text-orange-500" />
                    <span className="font-mono text-sm">{res.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Clock size={18} className="text-orange-500" />
                    <span className="font-mono text-sm">{res.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Users size={18} className="text-orange-500" />
                    <span className="font-mono text-sm">{res.partySize} Guests</span>
                  </div>
                </div>

                <button className="w-full py-3 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                  Manage Booking
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl">
            <p className="text-white/40 italic">No reservations found. Explore our experiences to book your first table.</p>
          </div>
        )}
      </div>
    </section>
  );
}
