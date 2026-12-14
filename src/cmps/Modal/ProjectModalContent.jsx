
function ProjectModalContent({ designProject }) {
  const { title, desc, thumbnail, fullSize } = designProject;

  return (
    <div className="modal modal-mobile project-modal-content">
      <div className="img_for_desktop">
        <img
          src={fullSize}
          alt={desc ? `${title} - ${desc}` : title}
        />
      </div>

      <div className="img_for_mobile">
        <img
          src={thumbnail}
          alt={desc ? `${title} - ${desc}` : title}
        />
      </div>
    </div>
  );
}

export default ProjectModalContent;
