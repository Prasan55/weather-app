import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  return <header className="navbar"><NavLink to="/" className="brand"><span className="brand-mark">☀</span><span>SkyCast</span></NavLink>
    <nav aria-label="Main navigation" className="nav-links">
      <NavLink to="/" end>Weather</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink>
    </nav>
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
      {theme === 'light' ? '☾ Dark' : '☀ Light'}
    </button>
  </header>;
}
