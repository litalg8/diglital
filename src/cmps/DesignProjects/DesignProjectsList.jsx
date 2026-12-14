import DesignProjectsPreview from './DesignProjectsPreview'


function DesignProjectsList({ designProjects =[]}) {
    return ( 
            <section className="design-projects">
                <div className="design-projects-title flex column padding align-center">
                 <h2>Projects</h2>
                 </div>
                <ul className="project-grid flex container">
                {designProjects.map(designProject =>
                    <DesignProjectsPreview designProject={designProject} key={designProject.id} />
                )}
            </ul>
            </section>
    )
}


export default DesignProjectsList;