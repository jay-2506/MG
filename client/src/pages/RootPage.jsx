import { useAuth } from '../context/AuthContext'
import Welcome from './Welcome'
import Home from './Home'

const RootPage = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold text-primary">Loading...</div>
      </div>
    )
  }

  return user ? <Home /> : <Welcome />
}

export default RootPage
