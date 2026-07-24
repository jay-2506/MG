import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiLogOut, FiHome, FiShoppingBag, FiPhone } from 'react-icons/fi';

const AdminSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: FiHome },
    { label: 'Manage Properties', path: '/admin/properties', icon: FiShoppingBag },
    { label: 'Manage Leads', path: '/admin/leads', icon: FiPhone },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-primary text-white shadow-lg fixed left-0 top-0 h-screen">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold">
            <span className="text-secondary">MG</span> Admin
          </h2>
        </div>
        
        <nav className="p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  isActive(item.path)
                    ? 'bg-secondary text-primary font-semibold'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg transition font-semibold"
          >
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden flex items-center justify-between bg-primary text-white p-4 shadow-lg">
        <h2 className="text-xl font-bold">
          <span className="text-secondary">MG</span> Admin
        </h2>
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden bg-primary text-white p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  isActive(item.path)
                    ? 'bg-secondary text-primary font-semibold'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg transition font-semibold mt-4"
          >
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </nav>
      )}
    </>
  );
};

export default AdminSidebar;
