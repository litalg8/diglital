import imgUrl from '../assets/imgs/me.jpg'
import Resume from '../assets/cv/LitalGottlieb-Resume.pdf';

function About({isAboutOpen}) {

    return (
        <section className={`about-card me container ${isAboutOpen ? 'open' : ''}`}>
            <div className="about-container flex">
                <div className="about flex column justify-center">
                    <div className="img-container">
                        <img src={imgUrl} alt="lital" />
                    </div>
                    <h2> Lital Gottlieb </h2>
                    <h3>Hamilton, Ontario</h3>
                    <h4> Degree in Visual Arts </h4>
                    <h4>Coding Academy Graduate</h4>
                </div>
                <div className="about-info flex column justify-space">
                    <h2>A little bit about me </h2>
                    <p> Once I stepped into the art world, may it be digital or not,
                        I found what makes me tick.
                        Along with photoshop, illustartor, indesign, CSS and HTML
                        I am also familiar with javaScript frameworks and SCSS.
                        My ability to adjust with whatever comes my way is what
                        will take me further in this field.
                    </p>
                    <div className="btn-container flex justify-space">
                    <a className="about-btn btn" href={Resume} download="LitalG_CV"> download cv</a>
                    <a className="about-btn btn" target="_blank" href="https://github.com/litalg8" rel="noreferrer">
                     check out my github
                    </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;