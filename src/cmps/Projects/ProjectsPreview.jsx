import ProjectModalContent from '../Modal/ProjectModalContent';
import { useModalContext } from '../../context/ModalContext';

function ProjectsPreview({ project }) {
  const { openModal } = useModalContext();
  const { title, desc, image } = project;

    const handleClick = () => {
    openModal(
      <ProjectModalContent project={project} />
    );
    };
    const previewImage = image.replace(
      '/upload/',
    '/upload/c_limit,w_600,q_auto/'
    );

  return (
    <li className="project-card">
      <button
        type="button"
        className="card justify-center align-center flex column"
        onClick={handleClick}
        aria-label={`View ${title}`}
      >
        <img
          loading="lazy"
          src={previewImage}
          alt={desc ? `${title} - ${desc}` : title}
        />
      </button>
    </li>
  );
}

export default ProjectsPreview;
