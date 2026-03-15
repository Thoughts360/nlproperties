import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Property } from '../data/types';

export function useProperties(featuredOnly = false) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'));
    
    if (featuredOnly) {
      q = query(collection(db, 'properties'), where('featured', '==', true), orderBy('createdAt', 'desc'));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const propertyData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Property[];
      setProperties(propertyData);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching properties:", err);
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [featuredOnly]);

  return { properties, loading, error };
}
