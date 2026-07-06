const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Property = require('../models/Property');
const Testimonial = require('../models/Testimonial');

dotenv.config();
connectDB();

async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected for seeding');
  await seedData();
}

const users = [
  { name: 'Admin', email: 'mg25@gmail.com', password: '123456', role: 'admin' },
  { name: 'John Agent', email: 'john@mgrealty.com', password: '123456', role: 'agent' }
];

const properties = [
  {
    title: 'Luxury 3BHK Apartment in Satellite',
    description: 'Spacious 3BHK apartment with premium amenities in a prime location',
    type: 'apartment',
    listingType: 'sale',
    price: 8500000,
    area: 1450,
    bedrooms: 3,
    bathrooms: 2,
    furnishing: 'fully-furnished',
    city: 'Ahmedabad',
    locality: 'Satellite',
    amenities: ['Gym', 'Swimming Pool', 'Park', '24x7 Security'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
    ],
    isFeatured: true,
    createdBy: null
  },
  {
    title: 'Premium Villa in Bopal',
    description: 'Beautiful 4BHK villa with private garden',
    type: 'villa',
    listingType: 'sale',
    price: 22000000,
    area: 3200,
    bedrooms: 4,
    bathrooms: 4,
    furnishing: 'semi-furnished',
    city: 'Ahmedabad',
    locality: 'Bopal',
    amenities: ['Private Garden', 'Car Parking', 'Club House'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde6b9e3d24?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ],
    isFeatured: true,
    createdBy: null
  },
  {
    title: '2BHK Flat for Rent in Navrangpura',
    description: 'Well-maintained 2BHK flat available for immediate rent',
    type: 'apartment',
    listingType: 'rent',
    price: 20000,
    area: 950,
    bedrooms: 2,
    bathrooms: 2,
    furnishing: 'semi-furnished',
    city: 'Ahmedabad',
    locality: 'Navrangpura',
    amenities: ['Lift', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
    ],
    isFeatured: false,
    createdBy: null
  },
  {
    title: 'Commercial Shop in SG Highway',
    description: 'Prime commercial space on main road',
    type: 'commercial',
    listingType: 'rent',
    price: 45000,
    area: 800,
    bedrooms: 0,
    bathrooms: 1,
    furnishing: 'unfurnished',
    city: 'Ahmedabad',
    locality: 'SG Highway',
    amenities: ['Main Road', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
    ],
    isFeatured: false,
    createdBy: null
  }
];

const testimonials = [
  {
    name: 'Amit Shah',
    title: 'Happy Buyer',
    content: 'MG Realty helped us find our dream home in just 2 weeks!',
    rating: 5,
    isActive: true
  },
  {
    name: 'Priya Patel',
    title: 'Property Seller',
    content: 'Excellent service and professional team.',
    rating: 5,
    isActive: true
  }
];

async function seedData() {
  try {
    await User.deleteMany();
    await Property.deleteMany();
    await Testimonial.deleteMany();

    const createdUsers = await User.create(users);
    const adminUserId = createdUsers[0]._id;

    properties.forEach(p => p.createdBy = adminUserId);
    await Property.create(properties);
    await Testimonial.create(testimonials);

    console.log('Sample data seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
