import { useState, useRef } from 'react';
import { Link } from 'react-scroll';
import Typewriter from 'typewriter-effect';
import Logo from './Logo';
import Burger from './Burger';
import Menu from './Menu';
import useOnOutsideClick from '../hooks/useOnOutsideClick';
import heroGraphic from '../assets/imgs/hero-ll.svg';


function AppHeader ({ onClick, onMobileAboutClick }) {

    const [open, setOpen] = useState(false);
    const node = useRef();

    useOnOutsideClick(node, () => setOpen(false));

    const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    return (
        <header className="app-header flex column">
            <div className="header-container container margin align-center">
                <nav className="main-nav flex  justify-space ">
                    <Logo onClick={scrollToTop} />

                    <ul className="route-nav">
                        <li className="item nav-item">
                            <Link to="projects" spy smooth>projects</Link>
                        </li>
                        <li className="item nav-item">
                            <Link to="cta" spy smooth onClick={onClick}>about</Link>
                        </li>
                        <li className="item nav-item">
                            <Link to="contact" spy smooth>contact</Link>
                        </li>
                    </ul>

                    <div className="mobile-menu" ref={node}>
                        <Burger open={open} setOpen={setOpen} />
                         <Menu
                        open={open}
                        setOpen={setOpen}
                        onClick={onMobileAboutClick}
                        />
                    </div>
                </nav>
            </div>


                <div className="hero-container container flex justify-space " >
                    <ul className="welcome-text flex column flex-start  ">
                    <li> <h1>Welcome!</h1></li>
                    <li> <h1><span className="bella">I'm Lital</span></h1></li>
                    <li><h2>
                    <Typewriter
                    onInit={(typewriter) => {
                     typewriter
                        .typeString('Graphic Designer')
                        .pauseFor(1500)
                        .deleteAll()
                        .typeString('Web Designer')
                        .pauseFor(1500)
                        .deleteAll()
                        .typeString('Digital Designer')
                        .start();
                     }}
                    />
                    </h2></li>
                 </ul>
                   <img src={heroGraphic} alt="" className="hero-ll-svg flex-end" aria-hidden="true" />
                </div>
           
        </header>
    )
}

export default AppHeader;