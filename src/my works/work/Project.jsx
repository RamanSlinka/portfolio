import React from 'react'
import s from './Project.module.scss'
import styleContainer from "../../common/styles/Container.module.scss";
import Reveal from "../../common/Components/Reveal/Reveal";


function Project(props) {

    return (
        <Reveal>
            <div className={s.project}>
                <div className={s.imageContainer} style={props.style}>
                    {props.link &&
                    <a href={props.link}
                       target="_blank"
                       rel="noopener noreferrer"
                       className={`${styleContainer.button} ${s.viewButton}`}>Click and view</a>}
                </div>
                <div className={s.projectInfo}>
                    <h3 className={s.projectTitle}>{props.title}</h3>
                    <span className={s.description}>{props.description}
                        <br/>{'>'}  <a href={props.viewCode}
                                   target="_blank"
                                   rel="noopener noreferrer"
                        >YOU CAN SEE CODE ON GITHUB</a>
                </span>

                </div>
            </div>
        </Reveal>
    )
}

export default Project;
