import React, {useState} from 'react'
import s from './DistantWork.module.scss'

import styleContainer from "../common/styles/Container.module.scss";
import Title from "../common/Components/Title/Title";
import CV_new from "../assets/files/Raman-Slinka-Frontend-Developer-CV.pdf"
import Svg_CV from "../assets/files/Raman Slinka .gif"

function DistantWork() {
    const [showPhone, setShowPhone] = useState(false);
    const btnHandler = () => {
        setShowPhone(!showPhone)
    }

    return (
        <div className={s.distantWorkBlock} id='CV'>
            <div className={styleContainer.container}>
                <Title text={'I will consider the option of remote work'}/>
                <div className={s.actions}>
                    <button
                        onClick={btnHandler}
                        className={styleContainer.button}><span className={styleContainer.descriptionBtn}>hire me</span>
                    </button>
                    <a href={CV_new}
                       target="_blank" rel="noopener noreferrer"
                       className={styleContainer.button}>
                        CV Here</a>
                </div>
                {showPhone &&
                <div className={s.phone}>
                    <h4>+48 511 455 493</h4>
                    <p className={s.phoneMessage}>or fill out the form</p>
                </div>}
                <div className={s.cvWrapper}>
                    <img className={s.CV}
                         src={Svg_CV} alt="CV"/>
                </div>
            </div>
        </div>
    )
}

export default DistantWork;
