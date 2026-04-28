import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, Send } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function WaitlistModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [email, setEmail] = useState(auth.currentUser?.email || '');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleJoin = async () => {
    if (!email) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'waitlist'), {
        email,
        userId: auth.currentUser?.uid || null,
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-[2rem] overflow-hidden p-8"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-orange-500/10 rounded-2xl text-orange-500">
                <Bell size={24} />
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="text-white" size={20} />
              </button>
            </div>

            <h2 className="text-3xl font-display text-white italic mb-4">Join the Waitlist</h2>
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              Be the first to know when new tables and exclusive experiences become available at Vivo.
            </p>

            {success ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500/10 text-green-500 p-6 rounded-2xl text-center font-bold uppercase tracking-widest text-xs"
              >
                You're on the list!
              </motion.div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-orange-500 outline-none transition-all"
                  />
                </div>
                
                <button
                  onClick={handleJoin}
                  disabled={loading || !email}
                  className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {loading ? 'Joining...' : 'Notify Me'}
                  <Send size={18} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
