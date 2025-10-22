
import React from 'react';
import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

const AdminLayout: React.FC = () => {
    const { isAuthenticated, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const isLoginPage = location.pathname === '/admin/login';

    return (
        <div className="min-h-screen bg-gray-100">
            {!isLoginPage && isAuthenticated && (
                <header className="bg-white shadow-sm">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <Link to="/admin/dashboard" className="text-2xl font-bold text-blue-800">
                                MA Repay Care - Admin
                            </Link>
                            <div className="flex items-center space-x-4">
                               <Link to="/" target="_blank" rel="noopener noreferrer">
                                   <Button variant="outline">View Site</Button>
                               </Link>
                                <Button onClick={handleLogout} variant="destructive">Logout</Button>
                            </div>
                        </div>
                    </div>
                </header>
            )}
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
