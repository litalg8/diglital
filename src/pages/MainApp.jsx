
import DesignProjectsList from '../cmps/DesignProjects/DesignProjectsList';
import { DESIGN_PROJECTS } from '../data/designProjects';

function MainApp() {
  return (
    <main className="main-app">
      <DesignProjectsList designProjects={DESIGN_PROJECTS} />
    </main>
  );
}

export default MainApp;