
import ProjectsList from '../cmps/Projects/ProjectsList';
import { PROJECTS } from '../data/projects';

function MainApp() {
  return (
    <main className="main-app">
      <ProjectsList projects={PROJECTS} />
    </main>
  );
}

export default MainApp;