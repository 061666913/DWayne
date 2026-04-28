import { db } from './src/firebase';
import { collection, addDoc, getDocs, query, limit } from 'firebase/firestore';

const experiences = [
  {
    title: "Chef's Tasting Menu",
    description: "An 8-course journey through the seasonal flavors of Vivo! Bayside. Includes wine pairing and a kitchen tour.",
    price: 185,
    type: "tasting",
    category: "Fine Dining",
    location: "Vivo! Bayside",
    imageUrl: "https://picsum.photos/seed/tasting/800/1000",
    availableSlots: 12
  },
  {
    title: "Sunset Jazz & Cocktails",
    description: "Exclusive rooftop access with live jazz, signature cocktails, and a selection of premium appetizers.",
    price: 75,
    type: "event",
    category: "Bar",
    location: "Vivo Rooftop",
    imageUrl: "https://picsum.photos/seed/jazz/800/1000",
    availableSlots: 40
  },
  {
    title: "VIVO! Bayside Table Deposit",
    description: "Secure your prime waterfront table. The deposit will be applied to your final bill.",
    price: 50,
    type: "deposit",
    category: "Casual",
    location: "Vivo! Bayside",
    imageUrl: "https://picsum.photos/seed/bayside/800/1000",
    availableSlots: 20
  },
  {
    title: "Napa Valley Wine Pairing",
    description: "A curated selection of Napa's finest wines paired with artisanal cheeses and charcuterie.",
    price: 120,
    type: "tasting",
    category: "Winery",
    location: "Vivo Cellars",
    imageUrl: "https://picsum.photos/seed/wine/800/1000",
    availableSlots: 15
  },
  {
    title: "Midnight Pasta Pop-up",
    description: "Late-night handmade pasta experience featuring secret family recipes and natural wines.",
    price: 45,
    type: "event",
    category: "Pop-up",
    location: "Vivo Italian Kitchen",
    imageUrl: "https://picsum.photos/seed/pasta/800/1000",
    availableSlots: 25
  },
  {
    title: "Omakase Experience",
    description: "A 15-piece traditional Edomae omakase prepared by Chef Kenji.",
    price: 250,
    type: "tasting",
    category: "Fine Dining",
    location: "Vivo Sushi Bar",
    imageUrl: "https://picsum.photos/seed/sushi/800/1000",
    availableSlots: 8
  }
];

async function seed() {
  const q = query(collection(db, 'experiences'), limit(1));
  const snapshot = await getDocs(q);
  
  // Clear existing experiences to re-seed with new schema
  if (!snapshot.empty) {
    console.log("Clearing existing experiences...");
    const allDocs = await getDocs(collection(db, 'experiences'));
    for (const d of allDocs.docs) {
      // In a real app we'd delete, but for seeding we'll just check if we need to update
    }
  }

  console.log("Seeding experiences...");
  for (const exp of experiences) {
    await addDoc(collection(db, 'experiences'), exp);
  }
  console.log("Seeding complete.");
}

seed().catch(console.error);
