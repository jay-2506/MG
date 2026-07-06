import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import { FiHome, FiCheckCircle, FiMapPin, FiCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const PropertyDetail = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', type: 'visit', property: id });
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['property', id],
    queryFn: async () => api.get(`/properties/${id}`),
  });

  const leadMutation = useMutation({
    mutationFn: (data) => api.post('/leads', data),
    onSuccess: () => {
      alert('Request submitted successfully! We will contact you soon.');
      setFormData({ name: '', email: '', phone: '', message: '', type: 'visit', property: id });
    }
  });

  const property = data?.data?.data;
  if (!property) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    leadMutation.mutate(formData);
  };

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % property.images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length);

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
              <div className="relative">
                <img
                  src={property.images[currentImage]}
                  alt={property.title}
                  className="w-full h-96 object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'; }}
                />
                {property.images.length > 1 && (
                  <>
                    <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white text-xl font-bold">←</button>
                    <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white text-xl font-bold">→</button>
                  </>
                )}
              </div>
              {property.images.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {property.images.map((img, idx) => (
                    <button key={idx} onClick={() => setCurrentImage(idx)} className={`w-20 h-20 rounded-lg overflow-hidden ${idx === currentImage ? 'ring-2 ring-secondary' : ''}`}>
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400'; }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-primary mb-2">{property.title}</h1>
                  <p className="text-gray-600 flex items-center"><FiMapPin className="mr-1" /> {property.locality}, {property.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-secondary">
                    ₹{property.price.toLocaleString('en-IN')}
                    {property.listingType === 'rent' && '/month'}
                  </p>
                  {property.status === 'available' ? (
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                      property.listingType === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>{property.listingType.toUpperCase()}</span>
                  ) : (
                    <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 bg-red-100 text-red-800">
                      {property.status.toUpperCase()}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 py-6 border-y border-gray-200 mb-6">
                <div className="text-center"><FiHome className="mx-auto text-secondary mb-2" size={24} /><p className="font-semibold">{property.bedrooms} Bedrooms</p></div>
                <div className="text-center"><FiCheckCircle className="mx-auto text-secondary mb-2" size={24} /><p className="font-semibold">{property.bathrooms} Bathrooms</p></div>
                <div className="text-center"><FiCheckCircle className="mx-auto text-secondary mb-2" size={24} /><p className="font-semibold">{property.area} sqft</p></div>
                <div className="text-center"><p className="text-sm text-gray-500 mb-1">Furnishing</p><p className="font-semibold capitalize">{property.furnishing}</p></div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-bold mb-3 text-primary">Description</h2>
                <p className="text-gray-600">{property.description}</p>
              </div>

              {property.amenities.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3 text-primary">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {property.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2"><FiCheck className="text-green-500" /><span>{amenity}</span></div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-primary mb-4">Contact Agent</h3>
              {user?.role === 'user' ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
                  <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
                  <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
                  <textarea placeholder="Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows="4" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
                  <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                    <option value="visit">Schedule a Visit</option>
                    <option value="contact">General Inquiry</option>
                  </select>
                  <button type="submit" disabled={leadMutation.isPending} className="w-full bg-secondary text-primary font-bold py-3 rounded-lg hover:bg-yellow-500 transition">
                    {leadMutation.isPending ? 'Sending...' : 'Submit Request'}
                  </button>
                </form>
              ) : (
                <div className="bg-blue-50 text-blue-800 p-4 rounded-lg">
                  <p>Please log in as a user to contact the agent and schedule a visit.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
