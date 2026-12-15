
import { bool, func } from 'prop-types';
import { Link } from 'react-scroll';
import styled from 'styled-components';

const Menu = ({ open, setOpen, onClick }) => {
  const closeMenu = () => setOpen(false);

  const handleAboutClick = () => {
    onClick();
    closeMenu();
  };

  return (
    <>
      <Overlay
        type="button"
        open={open}
        onClick={closeMenu}
        aria-label="Close navigation menu"
        tabIndex={-1}
      />

      <StyledMenu open={open}>
        <Link to="projects" spy={true} smooth={true} onClick={closeMenu}>
          projects
        </Link>

        <Link to="cta" spy={true} smooth={true} onClick={handleAboutClick}>
          about
        </Link>

        <Link to="contact" spy={true} smooth={true} onClick={closeMenu}>
          contact
        </Link>
      </StyledMenu>
    </>
  );
};

const Overlay = styled.button`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  background: rgba(0, 0, 0, 0.4);
  z-index: 101;

  opacity: ${({ open }) => open ? 1 : 0};
  visibility: ${({ open }) => open ? 'visible' : 'hidden'};
  transition: opacity 0.3s ease, visibility 0.3s ease;
`;

const StyledMenu = styled.nav`
  position: fixed;
  top: 5rem;
  right: 1rem;
  z-index: 105;

  display: flex;
  flex-direction: column;
  width: min(280px, calc(100vw - 2rem));
  padding: 1.5rem;

  background: ${({ theme }) => theme.primaryDark};
  border-radius: 8px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.25);

  transform: ${({ open }) =>
    open ? 'translateX(0)' : 'translateX(calc(100% + 2rem))'};
  opacity: ${({ open }) => open ? 1 : 0};
  visibility: ${({ open }) => open ? 'visible' : 'hidden'};
  pointer-events: ${({ open }) => open ? 'auto' : 'none'};

  transition: transform 0.35s ease, opacity 0.35s ease,
    visibility 0.35s ease;

  a {
    font-size: 1.1rem;
    text-transform: uppercase;
    padding: 1.25rem 0;
    font-weight: 700;
    letter-spacing: 0.2rem;
    color: ${({ theme }) => theme.primaryLight};
    text-decoration: none;
    text-align: center;
    cursor: pointer;

    & + a {
      border-top: 1px solid rgba(255, 255, 255, 0.2);
    }

    &:hover {
      color: ${({ theme }) => theme.primaryHover};
    }
  }
`;

Menu.propTypes = {
  open: bool.isRequired,
  setOpen: func.isRequired,
  onClick: func.isRequired,
};


export default Menu;
