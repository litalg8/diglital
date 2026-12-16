import { bool, func } from 'prop-types';

const Burger = ({ open, setOpen }) => {
  return (
    <button
      className={`burger ${open ? 'open' : ''}`}
      onClick={() => setOpen(!open)}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      type="button"
    >
      <div />
      <div />
      <div />
    </button>
  );
};

Burger.propTypes = {
  open: bool.isRequired,
  setOpen: func.isRequired
};

export default Burger;


