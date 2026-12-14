import ProjectModalContent from '../Modal/ProjectModalContent';
import { useModalContext } from '../../context/ModalContext';

// function DesignProjectsPreview({ designProject }) {
//       const { openModal } = useModalContext();
//     // const { isShowing, toggle } = useModal();
//     const { title, desc, thumbnail } = designProject;
//     return (
//         <>

//             <li className="design-project" onClick={toggle} >
//                 <div className="card justify-center align-center flex column">
//                     <img loading="lazy" src={thumbnail}  alt={desc ? `${title} - ${desc}` : title}/>
//                 </div>
//             </li>
//             {isShowing && (<Modal isShowing={isShowing} hide={toggle} designProject={designProject} />)}

//    </> )

// }
// export default DesignProjectsPreview;
function DesignProjectsPreview({ designProject }) {
  const { openModal } = useModalContext();
  const { title, desc, thumbnail } = designProject;

  const handleClick = () => {
    openModal(
      <ProjectModalContent designProject={designProject} />
    );
  };

  return (
    <li className="design-project">
      <button
        type="button"
        className="card justify-center align-center flex column"
        onClick={handleClick}
        aria-label={`View ${title}`}
      >
        <img
          loading="lazy"
          src={thumbnail}
          alt={desc ? `${title} - ${desc}` : title}
        />
      </button>
    </li>
  );
}

export default DesignProjectsPreview;
