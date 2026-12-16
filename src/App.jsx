import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from './theme';
import './assets/styles/global.scss';
import AppHeader from './cmps/AppHeader';
import AppFooter from './cmps/AppFooter';
import MainApp from './pages/MainApp';
import Cta from './cmps/Cta';
import { ModalProvider } from './context/ModalContext';

function App() {

  const [isAboutOpen,setIsAboutOpen]=useState(false); 
  const toggleAbout = () => {
  setIsAboutOpen((prev) => !prev);};
  const openAbout = () => { setIsAboutOpen(true);};

  return (
    <ThemeProvider theme={theme}>
       <ModalProvider>
      <AppHeader onClick={toggleAbout} onMobileAboutClick={openAbout}/>
      <MainApp />
      <Cta onClick={toggleAbout} isAboutOpen={isAboutOpen}  />
      <AppFooter />
      </ModalProvider>
    </ThemeProvider>
  );
}

export default App;
