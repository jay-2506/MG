import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';

const EditProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState(null);
  const [urlInput, setUrlInput] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['property', id],
    queryFn: async () => api.get(`/properties/${id}`),
  });

  useEffect(() => {
    if (data?.data?.data) {
      const p = data.data.data;
      setFormData({
        title: p.title || '',
        description: p.description || '',
        type: p.type || 'apartment',
        listingType: p.listingType || 'sale',
        price: p.price || '',
        area: p.area || '',
        bedrooms: p.bedrooms || '',
        bathrooms: p.bathrooms || '',
        furnishing: p.furnishing || 'unfurnished',
        city: p.city || '',
        locality: p.locality || '',
        address: p.address || '',
        coordinates: { lat: p.coordinates?.lat || '', lng: p.coordinates?.lng || '' },
        amenities: Array.isArray(p.amenities) ? p.amenities.join(', ') : '',
        images: Array.isArray(p.images) ? [...p.images] : [],
        status: p.status || 'available',
        isFeatured: p.isFeatured || false,
      });
    }
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: (updated) => api.put(`/properties/${id}`, updated),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminProperties']);
      queryClient.invalidateQueries(['property', id]);
      navigate('/admin/properties');
    },
    onError: (err) => {
      alert(err.response?.data?.message || 'Failed to update property');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      price: Number(formData.price),
      area: Number(formData.area),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      coordinates: {
        lat: Number(formData.coordinates.lat),
        lng: Number(formData.coordinates.lng),
      },
      amenities: formData.amenities
        ? formData.amenities.split(',').map((a) => a.trim()).filter(Boolean)
        : [],
      images: formData.images,
    };
    updateMutation.mutate(data);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('coordinates.')) {
      const coord = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        coordinates: { ...prev.coordinates, [coord]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const addImageUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (formData.images.includes(trimmed)) {
      alert('This URL has already been added.');
      return;
    }
    setFormData((prev) => ({ ...prev, images: [...prev.images, trimmed] }));
    setUrlInput('');
  };

  const removeImage = (idx) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  if (isLoading || !formData) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading property...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-primary">Edit Property</h2>
          <button
            onClick={() => navigate('/admin/properties')}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Back to Properties
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title & City */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Title</label>
              <input type="text" name="title" required value={formData.title} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">City</label>
              <input type="text" name="city" required value={formData.city} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Description</label>
            <textarea name="description" required rows="4" value={formData.description} onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
          </div>

          {/* Type / Listing / Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Type</label>
              <select name="type" value={formData.type} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="house">House</option>
                <option value="plot">Plot</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Listing Type</label>
              <select name="listingType" value={formData.listingType} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="sale">For Sale</option>
                <option value="rent">For Rent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Status</label>
              <select name="status" value={formData.status} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="available">Available</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>
          </div>

          {/* Price / Area / Beds / Baths */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Price</label>
              <input type="number" name="price" required value={formData.price} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Area (sqft)</label>
              <input type="number" name="area" required value={formData.area} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Bedrooms</label>
              <input type="number" name="bedrooms" required value={formData.bedrooms} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Bathrooms</label>
              <input type="number" name="bathrooms" required value={formData.bathrooms} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
          </div>

          {/* Locality / Furnishing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Locality</label>
              <input type="text" name="locality" required value={formData.locality} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Furnishing</label>
              <select name="furnishing" value={formData.furnishing} onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="unfurnished">Unfurnished</option>
                <option value="semi-furnished">Semi-Furnished</option>
                <option value="fully-furnished">Fully-Furnished</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Amenities (comma separated)</label>
            <input type="text" name="amenities" placeholder="Gym, Pool, Park" value={formData.amenities} onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
          </div>

          {/* ── IMAGE URLs ── */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Property Images (paste image URLs)
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImageUrl())}
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                type="button"
                onClick={addImageUrl}
                className="bg-secondary text-primary px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition whitespace-nowrap"
              >
                + Add
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Paste a direct image URL and click Add. Hover a thumbnail and click ✕ to remove.
            </p>

            {formData.images.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">
                {formData.images.map((url, idx) => (
                  <div key={idx} className="relative group w-24 h-24">
                    <img
                      src={url}
                      alt={`img-${idx}`}
                      className="w-24 h-24 object-cover rounded-lg border-2 border-gray-200"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden w-24 h-24 rounded-lg border-2 border-red-200 bg-red-50 items-center justify-center text-xs text-red-400 text-center p-1">
                      Invalid URL
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Featured */}
          <div className="flex items-center">
            <input type="checkbox" name="isFeatured" id="isFeatured" checked={formData.isFeatured} onChange={handleChange}
              className="h-4 w-4 text-secondary focus:ring-secondary border-gray-300 rounded" />
            <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-700">Feature this property</label>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={() => navigate('/admin/properties')}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" disabled={updateMutation.isPending}
              className="bg-secondary text-primary px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 disabled:opacity-50">
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProperty;
