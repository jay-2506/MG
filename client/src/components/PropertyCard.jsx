import { Link } from 'react-router-dom';
import { FiHome, FiCheckCircle } from 'react-icons/fi';

const PropertyCard = ({ property }) => {
  return (
    <Link to={`/property/${property._id}`} className="group">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:shadow-xl transition-shadow transition-transform duration-300 hover:-translate-y-1">
        <div className="relative">
          <img
            src={property.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'}
            alt={property.title}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'; }}
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
            {property.status === 'available' ? (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                property.listingType === 'sale' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
              }`}>
                {property.listingType.toUpperCase()}
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500 text-white">
                {property.status.toUpperCase()}
              </span>
            )}
          </div>
          {property.isFeatured && (
            <div className="absolute top-4 right-4">
              <span className="bg-secondary text-primary px-3 py-1 rounded-full text-xs font-semibold">Featured</span>
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-primary mb-2">{property.title}</h3>
          <p className="text-gray-500 text-sm mb-3">{property.locality}, {property.city}</p>
          <div className="flex items-center space-x-4 text-gray-600 text-sm mb-3">
            <span className="flex items-center"><FiHome className="mr-1" /> {property.bedrooms} Beds</span>
            <span className="flex items-center"><FiCheckCircle className="mr-1" /> {property.bathrooms} Baths</span>
            <span className="flex items-center"><FiCheckCircle className="mr-1" /> {property.area} sqft</span>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-2xl font-bold text-secondary">
              ₹{property.price.toLocaleString('en-IN')}
              {property.listingType === 'rent' && '/month'}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
