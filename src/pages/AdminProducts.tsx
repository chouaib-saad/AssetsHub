import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useTheme } from '@/components/theme-provider';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const { theme } = useTheme();

  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProducts(productsData);
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteDoc(doc(db, 'products', id));
      setProducts(products.filter((product) => product.id !== id));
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
        <h1 className="text-4xl font-bold mb-8">Manage Products</h1>
        <Link
          to="/admin/products/add"
          className="mb-4 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Product
        </Link>
        <div className="overflow-x-auto">
          <table
            className="min-w-full rounded shadow"
            style={{
              backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
              color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: theme === 'dark' ? '#4B5563' : '#F3F4F6',
                  color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                }}
              >
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Price</th>
                <th className="px-4 py-2 border">Category</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-gray-100 dark:hover:bg-gray-700"
                  style={{
                    backgroundColor: theme === 'dark' ? '#1F2937' : '#FFFFFF',
                    color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                  }}
                >
                  <td className="px-4 py-2 border">{product.name}</td>
                  <td className="px-4 py-2 border">{product.price}</td>
                  <td className="px-4 py-2 border">{product.category}</td>
                  <td className="px-4 py-2 border">
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="ml-2 px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;