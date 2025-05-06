import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatBot from './ChatBot';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col dark:bg-gray-950">
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <ChatBot />
            <Footer />
        </div>
    );
};

export default Layout; 