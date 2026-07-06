import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { FiHome, FiUsers, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const { data: propertiesRes } = useQuery({
    queryKey: ['allProperties'],
    queryFn: async () => api.get('/properties'),
  });

  const { data: leadsRes } = useQuery({
    queryKey: ['allLeads'],
    queryFn: async () => api.get('/leads'),
  });

  const totalProperties = propertiesRes?.data?.data?.length || 0;
  const totalLeads = leadsRes?.data?.data?.length || 0;
  const newLeads = leadsRes?.data?.data?.filter(l => l.status === 'new').length || 0;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          <button onClick={logout} className="flex items-center gap-2 text-gray-600 hover:text-primary">
            <FiLogOut /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg"><FiHome className="w-8 h-8 text-blue-600" /></div>
              <div>
                <p className="text-gray-500 text-sm">Total Properties</p>
                <p className="text-3xl font-bold text-primary">{totalProperties}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg"><FiUsers className="w-8 h-8 text-green-600" /></div>
              <div>
                <p className="text-gray-500 text-sm">Total Leads</p>
                <p className="text-3xl font-bold text-primary">{totalLeads}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg"><FiUsers className="w-8 h-8 text-yellow-600" /></div>
              <div>
                <p className="text-gray-500 text-sm">New Leads</p>
                <p className="text-3xl font-bold text-primary">{newLeads}</p>
              </div>
            </div>
          </div>
        </div>

        {user.role === 'admin' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/admin/properties/create" className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition block border-2 border-dashed border-secondary">
              <h3 className="text-xl font-bold text-primary mb-2">+ Add Property</h3>
              <p className="text-gray-600">Create a new property listing</p>
            </Link>
            <Link to="/admin/properties" className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition block">
              <h3 className="text-xl font-bold text-primary mb-2">Manage Properties</h3>
              <p className="text-gray-600">Add, edit, or remove property listings</p>
            </Link>
            <Link to="/admin/leads" className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition block">
              <h3 className="text-xl font-bold text-primary mb-2">Manage Leads</h3>
              <p className="text-gray-600">View and manage inquiries</p>
            </Link>
          </div>
        )}
        {user.role !== 'admin' && (
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <p className="text-gray-600">You are logged in! Only admins can manage properties and leads.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
