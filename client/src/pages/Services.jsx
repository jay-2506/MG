import { FiHome, FiCheckCircle } from 'react-icons/fi';

const Services = () => {
  const services = [
    { icon: FiHome, title: 'Buy Property', desc: 'Find your dream home from our curated list of verified properties' },
    { icon: FiCheckCircle, title: 'Sell Property', desc: 'Get the best price for your property with our expert guidance' },
    { icon: FiCheckCircle, title: 'Rent Property', desc: 'Perfect rental solutions for tenants and landlords' },
    { icon: FiCheckCircle, title: 'Legal Assistance', desc: 'Complete documentation and legal support' },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Our Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive real estate solutions tailored for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <service.icon className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
