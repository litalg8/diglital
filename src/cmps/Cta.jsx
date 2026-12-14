
import About from './About';

const TRAITS = [
  { id: 'creative', icon: 'fa fa-paint-brush fa-2x', label: 'Creative' },
  { id: 'detail', icon: 'fa-solid fa-wand-magic-sparkles fa-2x', label: 'Attention to detail' },
  { id: 'learner', icon: 'fa fa-bolt fa-2x', label: 'Fast Learner' },
];

function Cta  ({ onClick, isAboutOpen })  {
  return (
    <section className="cta align-center">
      <div className="cta-content container flex column padding align-center">
        <h2>advantages to hiring me</h2>
        <div className="company-info">
                    {TRAITS.map(({ id, icon, label }) => (
            <ul key={id} className="info-bullets flex column align-center">
              <li className="circle flex justify-center align-center">
                <div className={icon}></div>
              </li>
              <li>
                <h3>{label}</h3>
              </li>
            </ul>
          ))}
        </div>
      </div>
       <About isAboutOpen={isAboutOpen} />
        <div type="button" onClick={onClick} className="toggle-btn" aria-expanded={isAboutOpen}
        aria-label={isAboutOpen ? 'Hide about section' : 'Show more about me'}>
        <div className={`fa-solid ${isAboutOpen ? 'fa-chevron-up' : 'fa-chevron-down'} fa-2x`}></div>
    </div>

  
   
    </section>
  )
}

export default Cta;