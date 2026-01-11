import { useNavigate, useLocation } from 'react-router-dom'
import './navbar.css'

export default function Navbar(){
  const navigate = useNavigate()
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="nav-left">MergePDF</div>
        <div className="nav-buttons">
          <button className={`nav-btn ${isActive('/') ? 'active' : ''}`} onClick={() => navigate('/')}>Home</button>
          <button className={`nav-btn ${isActive('/merge') ? 'active' : ''}`} onClick={() => navigate('/merge')}>Merge PDF</button>
          <button className={`nav-btn ${isActive('/about') ? 'active' : ''}`} onClick={() => navigate('/about')}>About</button>
          <button className={`nav-btn ${isActive('/login') ? 'active' : ''}`} onClick={() => navigate('/login')}>Login</button>
          <button className={`nav-btn ${isActive('/signup') ? 'active' : ''}`} onClick={() => navigate('/signup')}>Signup</button>
        </div>
      </div>
    </nav>
  )
}
