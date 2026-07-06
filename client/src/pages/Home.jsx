import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import { FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const { data: propertiesRes } = useQuery({
    queryKey: ["featuredProperties"],
    queryFn: async () => api.get("/properties?isFeatured=true&limit=6"),
  });

  const { data: testimonialsRes } = useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => api.get("/testimonials"),
  });

  const properties = propertiesRes?.data?.data || [];
  const testimonials = testimonialsRes?.data?.data || [];

  const features = [
    {
      icon: FiCheckCircle,
      title: "Verified Properties",
      desc: "All properties are thoroughly verified",
    },
    {
      icon: FiCheckCircle,
      title: "Expert Agents",
      desc: "Experienced real estate professionals",
    },
    {
      icon: FiCheckCircle,
      title: "Best Deals",
      desc: "Get the best prices in market",
    },
    {
      icon: FiCheckCircle,
      title: "24/7 Support",
      desc: "Always here to help you",
    },
  ];

  const [searchParams, setSearchParams] = useState({
    city: "",
    type: "",
    minPrice: "",
    maxPrice: "",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchParams.city) params.append("city", searchParams.city);
    if (searchParams.type) params.append("type", searchParams.type);

    // Parse budget
    if (searchParams.budget) {
      if (searchParams.budget === "0-50L") {
        params.append("minPrice", "0");
        params.append("maxPrice", "5000000");
      } else if (searchParams.budget === "50L-1Cr") {
        params.append("minPrice", "5000000");
        params.append("maxPrice", "10000000");
      } else if (searchParams.budget === "1Cr+") {
        params.append("minPrice", "10000000");
      }
    }

    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-primary to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Find Your Dream Home
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Your perfect property is just a step away. Trust MG Reality to
              help you find the ideal home or investment in Gandhinagar.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="City / Locality"
                value={searchParams.city}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, city: e.target.value })
                }
                className="px-4 py-3 border rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <select
                value={searchParams.type}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, type: e.target.value })
                }
                className="px-4 py-3 border rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <option value="">Property Type</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="commercial">Commercial</option>
                <option value="plot">Plot</option>
              </select>
              <select
                value={searchParams.budget}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, budget: e.target.value })
                }
                className="px-4 py-3 border rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <option value="">Budget</option>
                <option value="0-50L">0-50L</option>
                <option value="50L-1Cr">50L-1Cr</option>
                <option value="1Cr+">1Cr+</option>
              </select>
              <button
                onClick={handleSearch}
                className="bg-secondary text-primary px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition flex items-center justify-center gap-2"
              >
                🔍 Search
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Why Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We make real estate simple and trustworthy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center"
              >
                <feat.icon className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {feat.title}
                </h3>
                <p className="text-gray-600">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary">
                Featured Properties
              </h2>
              <p className="text-gray-600">Hand-picked properties for you</p>
            </div>
            <button
              onClick={() => navigate("/listings")}
              className="text-secondary font-semibold hover:underline"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-16 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
              <p className="text-gray-300">
                Trusted by hundreds of happy customers
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t._id}
                  className="bg-white/10 backdrop-blur p-6 rounded-xl"
                >
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < t.rating ? "text-yellow-400" : "text-gray-400"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-200 mb-4 italic">{t.content}</p>
                  <p className="font-bold text-secondary">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
