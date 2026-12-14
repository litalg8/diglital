import { Link } from 'react-scroll';
import Typewriter from 'typewriter-effect';
import Logo from './Logo';

function AppHeader ({ onClick }) {
      const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    return (
        <header className="app-header flex justify-center">
            <div className="header-container container row">
                <nav className="main-nav flex justify-space">
                    <Logo  onClick={(scrollToTop)}></Logo>
                    <ul className="route-nav">
                        <li className="item nav-item"><Link to="projects" spy={true} smooth={true}> projects</Link></li>
                        <li className="item nav-item"><Link to="cta" spy={true} smooth={true} onClick={onClick}>about</Link></li>
                        <li className="item nav-item"><Link to="contact" spy={true} smooth={true}  >contact</Link></li>
                    </ul>
                </nav>
                <ul className="hero-container container flex column align-center ">
                    <li> <h1>Welcome!</h1></li>
                    <li> <h1><span className="bella">I'm Lital</span></h1></li>
                    <li><h2>
                    <Typewriter
                    onInit={(typewriter) => {
                    typewriter.typeString('Graphic Designer')
                    .pauseFor(1500)
                    .deleteAll()
                    .start();
                    typewriter.typeString('Web Designer')
                     .pauseFor(1500)
                    .deleteAll()
                    .start();
                    typewriter.typeString('digital Designer')
                   }}
                />
                    </h2></li>
                </ul>
            </div>
        </header>
    )
}

export default AppHeader;