import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';

const AdminPanel = () => {
  const { theme } = useTheme();

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: theme === 'dark' ? '#1F2937' : '#F9FAFB',
        color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
      }}
    >
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="p-6 rounded-lg shadow-md hover:shadow-lg transition"
            style={{
              backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
              color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
            }}
          >
            <Link to="/admin/products" className="block">
              <h2 className="text-2xl font-semibold mb-2">Manage Products</h2>
              <p className="text-gray-600">Add, edit, or delete products.</p>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="p-6 rounded-lg shadow-md hover:shadow-lg transition"
            style={{
              backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
              color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
            }}
          >
            <Link to="/admin/services" className="block">
              <h2 className="text-2xl font-semibold mb-2">Manage Services</h2>
              <p className="text-gray-600">Add, edit, or delete services.</p>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;