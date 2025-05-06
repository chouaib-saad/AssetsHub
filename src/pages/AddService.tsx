import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { toast } from 'sonner';
import { useTheme } from '@/components/theme-provider';

const AddService = () => {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!auth.currentUser) {
      toast.error('You must be logged in to add a service.');
      return;
    }

    if (!image) {
      toast.error('Please upload an image.');
      return;
    }

    const imageUrl = `/images/${image.name}`;

    try {
      // Save service details to Firestore
      await addDoc(collection(db, 'services'), {
        name,
        description,
        price: parseFloat(price),
        imageUrl,
        userId: auth.currentUser.uid, // Track the user who added the service
      });

      toast.success('Service added successfully!');
      navigate('/admin/services');
    } catch (error) {
      console.error('Error adding service:', error);
      toast.error('Failed to add service. Please check your permissions.');
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: theme === 'dark' ? '#1F2937' : '#F9FAFB',
        color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
      }}
    >
      <div
        className="min-h-screen p-8"
        style={{
          backgroundColor: theme === 'dark' ? '#1F2937' : '#F9FAFB',
          color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
        }}
      >
        <h1 className="text-4xl font-bold mb-8">Add Service</h1>
        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-lg shadow-md"
          style={{
            backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
            color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
          }}
        >
          <div className="mb-4">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: theme === 'dark' ? '#FFFFFF' : '#1F2937' }}
            >
              Service Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
              style={{
                backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
                color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                borderColor: theme === 'dark' ? '#4B5563' : '#D1D5DB',
              }}
              required
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: theme === 'dark' ? '#FFFFFF' : '#1F2937' }}
            >
              Price
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
              style={{
                backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
                color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                borderColor: theme === 'dark' ? '#4B5563' : '#D1D5DB',
              }}
              required
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: theme === 'dark' ? '#FFFFFF' : '#1F2937' }}
            >
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
              style={{
                backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
                color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                borderColor: theme === 'dark' ? '#4B5563' : '#D1D5DB',
              }}
              required
            ></textarea>
          </div>
          <div className="mb-4">
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: theme === 'dark' ? '#FFFFFF' : '#1F2937' }}
            >
              Image
            </label>
            <input
              type="file"
              onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring"
              style={{
                backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
                color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                borderColor: theme === 'dark' ? '#4B5563' : '#D1D5DB',
              }}
              required
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded hover:bg-blue-700"
            style={{
              backgroundColor: theme === 'dark' ? '#2563EB' : '#3B82F6',
              color: '#FFFFFF',
            }}
          >
            Add Service
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddService;