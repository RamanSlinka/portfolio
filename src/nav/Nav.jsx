import React, {useEffect} from 'react'
import s from './Nav.module.scss'
import {Link, scrollSpy} from "react-scroll";

function Nav() {
    useEffect(() => scrollSpy.update(), []);

    return (
        <div className={s.nav}>

            <Link
                activeClass={s.active}
                to="main"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
            >Main</Link>
            <Link
                activeClass={s.active}
                to="skills"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
            >Skills</Link>

            <Link
                activeClass={s.active}
                to="projects"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
            >Projects</Link>
            <Link
                activeClass={s.active}
                to="CV"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
            >CV</Link>
            <Link
                activeClass={s.active}
                to="contact"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
            >Contact</Link>


        </div>
    );
}

export default Nav;
