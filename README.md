# MG Realty - Real Estate Broker Website

A full-stack real estate web application built with the MERN stack.

## Tech Stack

**Frontend**: React + Vite, Tailwind CSS, React Router, TanStack Query (React Query)
**Backend**: Node.js + Express.js, JWT Authentication, MongoDB with Mongoose
**Other**: Multer, Cloudinary (for image uploads - optional)

## Features

### Public Pages
- Home page with search, featured properties, testimonials
- Property listings with advanced filters (price, type, bedrooms, etc.)
- Property detail page with image gallery and contact form
- About, Services, and Contact pages

### Admin Panel
- Secure login with JWT
- Dashboard overview
- Manage properties (CRUD operations)
- Manage leads/inquiries with status updates

## Getting Started

### Prerequisites
- Node.js
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repo
2. Set up backend:
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your configuration
```

3. Set up frontend:
```bash
cd ../client
npm install
cp .env.example .env
```

4. Seed sample data:
```bash
cd ../server
npm run seed
```

5. Run the app:
   - Backend: `cd server && npm run dev`
   - Frontend: `cd client && npm run dev`

### Default Admin Credentials
- Email: admin@mgrealty.com
- Password: 123456

## Environment Variables

### Backend (.env in server/)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mg-realty
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Optional for Cloudinary & Email
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

## Project Structure

```
.
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   └── services/      # API services
│   └── ...
└── server/                # Express backend
    ├── models/            # Mongoose schemas
    ├── routes/            # API routes
    ├── middleware/        # Express middleware
    ├── config/            # Database config
    └── ...
```

## License

MIT
