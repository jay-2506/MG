import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const ManageProperties = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['adminProperties'],
    queryFn: async () => api.get('/properties'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/properties/${id}`),
    onSuccess: () => queryClient.invalidateQueries(['adminProperties']),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => api.put(`/properties/${id}`, { status }),
    onSuccess: () => queryClient.invalidateQueries(['adminProperties']),
  });

  const properties = data?.data?.data || [];

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Manage Properties</h1>
          <div className="flex items-center gap-4">
            {user?.role === 'admin' && (
              <Link
                to="/admin/properties/create"
                className="bg-secondary text-primary px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
              >
                + Add Property
              </Link>
            )}
            <Link to="/admin" className="text-gray-600 hover:text-primary">← Back</Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {properties.map(prop => (
                  <tr key={prop._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <img src={prop.images[0] || 'https://via.placeholder.com/40'} alt="" className="w-10 h-10 rounded mr-3 object-cover" />
                        <div>
                          <p className="font-medium text-gray-900">{prop.title}</p>
                          <p className="text-sm text-gray-500">{prop.locality}, {prop.city}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 capitalize">{prop.type} • {prop.listingType}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">₹{prop.price.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4">
                      <select
                        value={prop.status}
                        onChange={(e) => updateStatusMutation.mutate({ id: prop._id, status: e.target.value })}
                        disabled={updateStatusMutation.isPending}
                        className={`px-2 py-1 text-xs rounded-full border-none cursor-pointer focus:ring-2 focus:ring-secondary focus:outline-none ${prop.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}
                      >
                        <option value="available">Available</option>
                        <option value="sold">Sold</option>
                        <option value="rented">Rented</option>
                      </select>
                    </td>
                    {user?.role === 'admin' && (
              <td className="px-6 py-4 flex gap-2">
                <Link to={`/admin/properties/edit/${prop._id}`} className="text-blue-600 hover:text-blue-800"><FiEdit /></Link>
                <button onClick={() => deleteMutation.mutate(prop._id)} className="text-red-600 hover:text-red-800"><FiTrash2 /></button>
              </td>
            )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageProperties;
