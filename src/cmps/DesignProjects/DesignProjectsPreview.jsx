
import Modal from '../Modal'
import useModal from '../../hooks/useModal';

function DesignProjectsPreview({ designProject }) {
    const { isShowing, toggle } = useModal();
    const { title, desc, thumbnail } = designProject;
    return (
        <>

            <li className="design-project" onClick={toggle} >
                <div className="card justify-center align-center flex column">
                    <img loading="lazy" src={thumbnail}  alt={desc ? `${title} - ${desc}` : title}/>
                </div>
            </li>
            {isShowing && (<Modal isShowing={isShowing} hide={toggle} designProject={designProject} />)}

   </> )

}
export default DesignProjectsPreview;
