import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Listings from './pages/Listings'
import PropertyDetail from './pages/PropertyDetail'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Login from './pages/admin/Login';
import UserLogin from './pages/UserLogin';
import UserSignup from './pages/UserSignup';
import AdminSignup from './pages/admin/AdminSignup';
import CreateProperty from './pages/admin/CreateProperty';
import EditProperty from './pages/admin/EditProperty';
import Dashboard from './pages/admin/Dashboard'
import ManageProperties from './pages/admin/ManageProperties'
import ManageLeads from './pages/admin/ManageLeads'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<UserLogin />} />
            <Route path="/signup" element={<UserSignup />} />
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/signup" element={<AdminSignup />} />
            <Route path="/admin" element={<ProtectedRoute adminOnly={true}><Dashboard /></ProtectedRoute>} />
            <Route path="/admin/properties" element={<ProtectedRoute adminOnly={true}><ManageProperties /></ProtectedRoute>} />
            <Route path="/admin/properties/create" element={<ProtectedRoute adminOnly={true}><CreateProperty /></ProtectedRoute>} />
            <Route path="/admin/properties/edit/:id" element={<ProtectedRoute adminOnly={true}><EditProperty /></ProtectedRoute>} />
            <Route path="/admin/leads" element={<ProtectedRoute adminOnly={true}><ManageLeads /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}

export default App
