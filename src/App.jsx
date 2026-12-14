import { useState, useRef } from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from './theme';
import './assets/styles/global.scss';
import useOnOutsideClick from './hooks/useOnOutsideClick';
import Burger from './cmps/Burger';
import Menu from './cmps/Menu';
import AppHeader from './cmps/AppHeader';
import AppFooter from './cmps/AppFooter';
import MainApp from './pages/MainApp';
import Cta from './cmps/Cta';

// const toggleAbout = () => {
//   setIsAboutOpen((prev) => !prev);
// };

// const openAbout = () => {
//   setIsAboutOpen(true);
// };
function App() {
  const [open, setOpen] = useState(false);
  const [isAboutOpen,setIsAboutOpen]=useState(false); 
  const node = useRef();


  
  useOnOutsideClick(node, () => setOpen(false));
  const toggleAbout = () => {
  setIsAboutOpen((prev) => !prev);};
  const openAbout = () => { setIsAboutOpen(true);};

  return (
    <ThemeProvider theme={theme}>
      <AppHeader onClick={toggleAbout} />
   
      <div className="mobile-menu" ref={node}>
        <Menu open={open} setOpen={setOpen} onClick={openAbout} isAboutOpen={isAboutOpen} />
        <Burger open={open} setOpen={setOpen} />
      </div>
      <MainApp />
      <Cta onClick={toggleAbout} isAboutOpen={isAboutOpen}  />
      <AppFooter />
    </ThemeProvider>
  );
}

export default App;
