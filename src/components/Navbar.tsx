import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { LogIn, LogOut, User as UserIcon } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
          await setDoc(userRef, {
            uid: currentUser.uid,
            displayName: currentUser.displayName,
            email: currentUser.email,
            photoURL: currentUser.photoURL,
            role: 'guest',
            createdAt: serverTimestamp(),
          });
        }
      }
    });
  }, []);

  const handleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider);
  };

  const handleLogout = () => signOut(auth);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-sm border-b border-white/5 px-6 py-4 flex justify-between items-center">
      <div className="text-xl font-display tracking-tighter text-white uppercase italic">
        Vivo <span className="text-orange-500">Experience</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/60">
          <a href="#" className="hover:text-white transition-colors">Discover</a>
          <a href="#" className="hover:text-white transition-colors">Events</a>
          <a href="#" className="hover:text-white transition-colors">Wineries</a>
        </div>
        <div className="h-4 w-px bg-white/10 hidden md:block" />
        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-white/20" />
              <span className="hidden sm:inline">{user.displayName}</span>
            </div>
            <button onClick={handleLogout} className="p-2 text-white/60 hover:text-white transition-colors">
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-orange-500 hover:text-white transition-all"
          >
            <LogIn size={18} />
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
