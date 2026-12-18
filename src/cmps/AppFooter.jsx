import Logo from './Logo';
import Resume from '../assets/cv/LitalGottlieb-Resume.pdf';


const SOCIALMEDIA = [
  { id: 'facebook', icon: 'fa fa-facebook-f',link:"https://www.facebook.com/lital.gottlieb" },
  { id: 'twitter', icon: 'fa fa-twitter',link:"https://twitter.com/litalgottlieb"},
  { id: 'instagram', icon: 'fa fa-instagram',link:"https://www.instagram.com/lital.gottlieb/?hl=en" },
  { id: 'pintrest', icon: 'fa fa-pinterest',link:"https://www.pinterest.com/gottlieb1028/_saved/" },
];

function AppFooter() {


  return (
    <footer className="footer-container contact">
      <nav className="main-footer container flex justify-space">
        <span className="footer-logo"><Logo alt="logo" /></span>
        <div className="footer-links flex column">
          <a className="cv-link" href={Resume} download="LitalGottlieb_CV"> Download my cv {'>'} </a>
           <ul className="social-list flex align-center">
              {SOCIALMEDIA.map(({ id, icon, link }) => (
                <li key={id} className="flex">
                  <a href={link} target="_blank" rel="noopener noreferrer"className="flex align-center justify-center">
                  <div className={icon}></div>
                  </a>
                </li>
              ))}
           </ul>
        </div>
      </nav>
    </footer>

  )
}
export default AppFooter;
