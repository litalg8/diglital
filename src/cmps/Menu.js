import { bool, func } from 'prop-types';
import { Link } from 'react-scroll';

const Menu = ({ open, setOpen, onClick }) => {
  const closeMenu = () => setOpen(false);

  const handleAboutClick = () => {
    onClick();
    closeMenu();
  };

  return (
    <>
      <button
        className={`menu-overlay ${open ? 'open' : ''}`}
        type="button"
        onClick={closeMenu}
        aria-label="Close navigation menu"
        tabIndex={-1}
      />

      <nav className={`mobile-nav ${open ? 'open' : ''}`}>
        <Link to="projects" spy smooth onClick={closeMenu}>
          projects
        </Link>

        <Link to="cta" spy smooth onClick={handleAboutClick}>
          about
        </Link>

        <Link to="contact" spy smooth onClick={closeMenu}>
          contact
        </Link>
      </nav>
    </>
  );
};

Menu.propTypes = {
  open: bool.isRequired,
  setOpen: func.isRequired,
  onClick: func.isRequired,
};

export default Menu;
