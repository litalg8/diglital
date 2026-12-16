
function ProjectModalContent({ project }) {
  const { title, desc, image} = project;

  return (
    <div className="modal modal-mobile project-modal-content">
        <img
          src={image}
          alt={desc ? `${title} - ${desc}` : title}
        />
      </div>
  );
}

export default ProjectModalContent;
