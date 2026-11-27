import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Overview', tag: 'Home' },
  { to: '/dashboard', label: 'Performance Dashboard', tag: 'Exp 7' },
  { to: '/sentiment', label: 'Sentiment & Voice AI', tag: 'Exp 5,6,9' },
  { to: '/image', label: 'Image Classifier', tag: 'Exp 8' },
  { to: '/history', label: 'MongoDB History', tag: 'Exp 10' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-heading">Navigation</p>
      <nav className="sidebar-nav">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span>{item.label}</span>
            <span className="nav-tag">{item.tag}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
