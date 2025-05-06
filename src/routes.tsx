import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Index from '@/pages/Index';
import ProductsPage from '@/pages/ProductsPage';
import ProductDetail from '@/pages/ProductDetail';
import ServicesPage from '@/pages/ServicesPage';
import ServiceDetail from '@/pages/ServiceDetail';
import CartPage from '@/pages/CartPage';
import AboutPage from '@/pages/AboutPage';
import HireDesigner from '@/pages/HireDesigner';
import Layout from '@/components/Layout';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/Signup';
import ProfilePage from './pages/ProfilePage';
import AdminLogin from './pages/AdminLogin';
import PrivateRoute from './components/PrivateRoute';
import AdminPanel from './pages/AdminPanel';
import AdminProducts from './pages/AdminProducts';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import AdminServices from './pages/AdminServices';
import AddService from './pages/AddService';
import EditService from './pages/EditService';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Index />,
            },
            {
                path: 'products',
                element: <ProductsPage />,
            },
            {
                path: 'products/:id',
                element: <ProductDetail />,
            },
            {
                path: 'services',
                element: <ServicesPage />,
            },
            {
                path: 'services/:id',
                element: <ServiceDetail />,
            },
            {
                path: 'cart',
                element: <CartPage />,
            },
            {
                path: 'about',
                element: <AboutPage />,
            },
            {
                path: 'hire-designer',
                element: <HireDesigner />,
            },
            {
                path: 'login',
                element: <LoginPage />,
            },
            {
                path: 'signup',
                element: <SignupPage />,
            },
            {
                path: 'profile',
                element: <ProfilePage />,
            },
            {
                path: 'admin-login',
                element: <AdminLogin />,
            },
            {
                path: 'admin',
                element: (
                    <PrivateRoute>
                        <AdminPanel />
                    </PrivateRoute>
                ),
            },
            {
                path: 'admin/products',
                element: (
                    <PrivateRoute>
                        <AdminProducts />
                    </PrivateRoute>
                ),
            },
            {
                path: 'admin/products/add',
                element: (
                    <PrivateRoute>
                        <AddProduct />
                    </PrivateRoute>
                ),
            },
            {
                path: 'admin/products/edit/:id',
                element: (
                    <PrivateRoute>
                        <EditProduct />
                    </PrivateRoute>
                ),
            },
            {
                path: 'admin/services',
                element: (
                    <PrivateRoute>
                        <AdminServices />
                    </PrivateRoute>
                ),
            },
            {
                path: 'admin/services/add',
                element: (
                    <PrivateRoute>
                        <AddService />
                    </PrivateRoute>
                ),
            },
            {
                path: 'admin/services/edit/:id',
                element: (
                    <PrivateRoute>
                        <EditService />
                    </PrivateRoute>
                ),
            },
            {
                path: '*',
                element: <Index />,
            },
        ],
    },
]);

export function AppRouter() {
    return <RouterProvider router={router} />;
}