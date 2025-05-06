import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/firebase';
import ServiceCard from '@/components/ServiceCard';
import Navbar from '@/components/Navbar';

const ServicesPage = () => {
  const [services, setServices] = useState([]);

  const handleServiceData = (service) => ({
    id: service.id || '',
    title: service.name?.trim() || 'Untitled Service', // Map 'name' to 'title'
    description: service.description?.trim() || 'No description available.',
    price: service.price || 0,
    category: service.category?.trim() || 'Uncategorized',
    deliverables: Array.isArray(service.deliverables) ? service.deliverables : ['No deliverables available'],
    image: service.image || '',
    ...service,
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'services'), (snapshot) => {
      const fetchedServices = snapshot.docs.map((doc) => handleServiceData({ id: doc.id, ...doc.data() }));
      setServices(fetchedServices);
    });

    return () => unsubscribe(); // Cleanup listener on unmount
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
      <Navbar />

      <main className="container mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl font-bold mb-8">Our Services</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service || {}} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default ServicesPage;