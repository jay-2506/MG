import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import { useLocation } from 'react-router-dom';

const Listings = () => {
  const location = useLocation();

  const getInitialFilters = () => {
    const searchParams = new URLSearchParams(location.search);
    return {
      listingType: searchParams.get('listingType') || '',
      type: searchParams.get('type') || '',
      city: searchParams.get('city') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      bedrooms: searchParams.get('bedrooms') || '',
    };
  };

  const [filters, setFilters] = useState(getInitialFilters());
  const [page, setPage] = useState(1);

  // Re-sync filters if location search changes
  useEffect(() => {
    setFilters(getInitialFilters());
    setPage(1);
  }, [location.search]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    params.append('page', page);
    return params.toString();
  };

  const { data } = useQuery({
    queryKey: ['properties', filters, page],
    queryFn: async () => api.get(`/properties?${buildQuery()}`),
  });

  const properties = data?.data?.data || [];
  const pagination = data?.data?.pagination || {};

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-primary mb-8">Properties</h1>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center mb-4">
            <h3 className="text-xl font-semibold text-primary">Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <select name="listingType" value={filters.listingType} onChange={handleFilterChange} className="px-3 py-2 border rounded-lg">
              <option value="">All</option>
              <option value="sale">Sale</option>
              <option value="rent">Rent</option>
            </select>
            <select name="type" value={filters.type} onChange={handleFilterChange} className="px-3 py-2 border rounded-lg">
              <option value="">Type</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="commercial">Commercial</option>
              <option value="plot">Plot</option>
            </select>
            <input name="city" placeholder="City" value={filters.city} onChange={handleFilterChange} className="px-3 py-2 border rounded-lg" />
            <input name="minPrice" placeholder="Min Price" value={filters.minPrice} onChange={handleFilterChange} className="px-3 py-2 border rounded-lg" />
            <input name="maxPrice" placeholder="Max Price" value={filters.maxPrice} onChange={handleFilterChange} className="px-3 py-2 border rounded-lg" />
            <select name="bedrooms" value={filters.bedrooms} onChange={handleFilterChange} className="px-3 py-2 border rounded-lg">
              <option value="">Bedrooms</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No properties found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {properties.map(prop => <PropertyCard key={prop._id} property={prop} />)}
            </div>
            <div className="flex justify-center gap-2">
              {pagination.prev && (
                <button onClick={() => setPage(pagination.prev.page)} className="px-4 py-2 bg-white rounded-lg shadow hover:shadow-md">Previous</button>
              )}
              <span className="px-4 py-2 bg-secondary text-primary rounded-lg font-semibold">{page}</span>
              {pagination.next && (
                <button onClick={() => setPage(pagination.next.page)} className="px-4 py-2 bg-white rounded-lg shadow hover:shadow-md">Next</button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Listings;
