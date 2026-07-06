const About = () => {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">About MG REALITY</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Your trusted real estate partner in Gandhinagar and beyond</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800" alt="About Us" className="rounded-xl shadow-lg" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              MG REALITY was founded with a simple mission: to make real estate transactions transparent, easy, and trustworthy for everyone in Gandhinagar and nearby areas.
            </p>
            <p className="text-gray-600 mb-4">
              With over a decade of experience in Gandhinagar's real estate market, we've helped hundreds of families find their dream homes and investors make smart decisions.
            </p>
            <p className="text-gray-600">
              Our team of expert agents is committed to providing personalized service and finding the perfect property for every client.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-4xl font-bold text-secondary mb-2">500+</h3>
            <p className="text-gray-600">Happy Clients</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-4xl font-bold text-secondary mb-2">1000+</h3>
            <p className="text-gray-600">Properties Sold</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-4xl font-bold text-secondary mb-2">10+</h3>
            <p className="text-gray-600">Years Experience</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
