import { Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AdminLayout from './components/AdminLayout'
import RootPage from './pages/RootPage'
import Listings from './pages/Listings'
import PropertyDetail from './pages/PropertyDetail'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Login from './pages/admin/Login'
import UserLogin from './pages/UserLogin'
import UserSignup from './pages/UserSignup'
import CreateProperty from './pages/admin/CreateProperty'
import EditProperty from './pages/admin/EditProperty'
import Dashboard from './pages/admin/Dashboard'
import ManageProperties from './pages/admin/ManageProperties'
import ManageLeads from './pages/admin/ManageLeads'
import ProtectedRoute from './components/ProtectedRoute'

function AppContent() {
  const location = useLocation()
  const isWelcomePage = location.pathname === '/' && !localStorage.getItem('token')
  const isAdminRoute = location.pathname.startsWith('/admin')

  if (isAdminRoute) {
    return (
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout><ProtectedRoute adminOnly={true}><Dashboard /></ProtectedRoute></AdminLayout>} />
          <Route path="/admin/properties" element={<AdminLayout><ProtectedRoute adminOnly={true}><ManageProperties /></ProtectedRoute></AdminLayout>} />
          <Route path="/admin/properties/create" element={<AdminLayout><ProtectedRoute adminOnly={true}><CreateProperty /></ProtectedRoute></AdminLayout>} />
          <Route path="/admin/properties/edit/:id" element={<AdminLayout><ProtectedRoute adminOnly={true}><EditProperty /></ProtectedRoute></AdminLayout>} />
          <Route path="/admin/leads" element={<AdminLayout><ProtectedRoute adminOnly={true}><ManageLeads /></ProtectedRoute></AdminLayout>} />
        </Routes>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      {!isWelcomePage && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<RootPage />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/signup" element={<UserSignup />} />
        </Routes>
      </main>
      {!isWelcomePage && <Footer />}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
