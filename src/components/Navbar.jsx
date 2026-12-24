import { NavLink } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';

const Navbar = () => {
  const { likedPostIds, bookmarkedPostIds, followedUserIds, darkMode, toggleDarkMode } =
    useSocial();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-dot" />
          <span>PulseSocial</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Feed
          </NavLink>
          <NavLink
            to="/explore"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Profiles ({followedUserIds.length})
          </NavLink>
          <NavLink
            to="/profile/1"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            My Profile
          </NavLink>
        </nav>

        <div className="nav-actions">
          <span className="nav-pill" title="Liked Posts">
            ♥ {likedPostIds.length}
          </span>
          <span className="nav-pill" title="Saved Posts">
            🔖 {bookmarkedPostIds.length}
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
