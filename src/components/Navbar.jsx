import { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { RiLogoutBoxLine } from 'react-icons/ri';
import '../App.css';
import NextGenLogo from '../images/NextGenLogo.png';
import { useUser } from '../context/userContext';

const navItems = [
  { label: 'MoneyShot', path: '/home' },
  { label: 'Financial Journal', path: '/financialJournal' },
  { label: 'Debt Page', path: '/debtPage' },
  { label: 'Simulation Lab', path: '/simulationOverview' },
  { label: 'Strategy Track', path: '/strategyOverview' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { logout, username } = useUser();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);
  const avatarLetter = username ? username.charAt(0).toUpperCase() : '';

  const handleLogout = () => {
    logout();
    navigate('/sign-in');
  };

  const toggleAccountMenu = (event) => {
    event.stopPropagation();
    setAccountMenuOpen((current) => !current);
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);

const toggleSidebar = () => setSidebarOpen((prev) => !prev);
const closeSidebar = () => setSidebarOpen(false);


  const closeAccountMenu = () => setAccountMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.pageYOffset;
      if (currentY <= 0) {
        setHidden(false);
        lastScroll.current = 0;
        return;
      }

      if (currentY > lastScroll.current + 5) {
        setHidden(true);
        closeAccountMenu();
      } else if (currentY < lastScroll.current - 5) {
        setHidden(false);
      }

      lastScroll.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`top-nav${hidden ? ' hidden' : ''}`} onClick={closeAccountMenu}>
        <div className="nav-brand">
          <img src={NextGenLogo} alt="NextGen logo" className="nav-logo" />
        </div>
        <div className="nav-brand">
 
</div>

{/* Burger menu button */}
<button
  className="menu-toggle"
  onClick={toggleSidebar}   // <-- use state, not querySelector
  aria-label="Toggle menu"
>
  &#9776; {/* Unicode burger icon */}
</button>


{/* Sidebar */}
<div className={`sidenav ${sidebarOpen ? 'active' : ''}`}>
  <button className="nav-close-btn" onClick={closeSidebar}>&times;</button>
  <ul>
    {navItems.map((item) => (
      <li key={item.path}>
        <NavLink
          to={item.path}
          className="nav-link"
          onClick={closeSidebar}
        >
          {item.label}
        </NavLink>
      </li>
    ))}
  </ul>
</div>

{sidebarOpen && <div className="nav-backdrop" onClick={closeSidebar} />}



        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                onClick={closeAccountMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-account">
          <button
            type="button"
            className="nav-avatar-btn"
            onClick={toggleAccountMenu}
            aria-label="Open account menu"
          >
            <span className="nav-avatar">{avatarLetter}</span>
          </button>

          {accountMenuOpen && (
            <div className="account-menu" onClick={(event) => event.stopPropagation()}>
              <button className="nav-logout-btn" onClick={handleLogout}>
                <RiLogoutBoxLine />
                Log out
              </button>
            </div>
          )}
        </div>
      </nav>

      {accountMenuOpen && <div className="account-menu-backdrop" onClick={closeAccountMenu} />}
    </>
  );
};

export default Navbar;