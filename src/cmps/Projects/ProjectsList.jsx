import ProjectsPreview from './ProjectsPreview'


function ProjectsList({ projects =[]}) {
    return ( 
            <section className="design-projects">
                <div className="projects flex column padding align-center">
                 <h2>Projects</h2>
                 </div>
                <ul className="project-grid flex container">
                {projects.map(project =>
                    <ProjectsPreview project={project} key={project.id} />
                )}
            </ul>
            </section>
    )
}


export default ProjectsList;