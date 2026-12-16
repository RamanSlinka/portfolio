import React from 'react'
import s from './Skills.module.scss'
import styleContainer from '../common/styles/Container.module.scss'
import Skill from "./skill/Skill";
import Title from "../common/Components/Title/Title";
import {
    SiTypescript,
    SiRedux,
    SiHtml5,
    SiCss,
    SiJavascript,
    SiReact,
    SiJest,
    SiAngular, SiReactivex, SiJirasoftware
} from 'react-icons/si';
import {DiSass} from 'react-icons/di';
import {FaGit, FaNetworkWired} from 'react-icons/fa';
import Reveal from "../common/Components/Reveal/Reveal";
import {GrNode} from "react-icons/gr";
import {RiTeamLine} from "react-icons/ri";

function Skills() {
    return (
        <div id='skills' className={s.skillsBlock}>
            <div className={`${styleContainer.container} ${s.skillsContainer}`}>
                <Title text={'Skills'}/>

                <div className={s.skills}>
                    <Reveal>
                        <Skill
                            icon={<SiJavascript/>}
                            title={'Java Script'}
                            description={'ES6 , Conditions, Loops and iteration, Grammar and types, Functions, Using promises, Arrays, Expressions and operators, Objects, Regular expressions, etc....'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiAngular/>}
                            title={'Angular'}
                            description={'SPA, Components, Module, Service, Pipes, Data binding, Forms, Routing, ' +
                                'Change detection, Dependency Injection,REST API + HTTP,  etc...'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiReactivex/>}
                            title={'RxJs'}
                            description={' Observable, Observers, Subjects, Operators, types of unsubscriptions, cold/hot observable,  etc...'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiReact/>}
                            title={'React'}
                            description={'SPA, Props, Route, UI, BLL, State, VirtualDOM, FLUX, REST API, Pure function, Hooks, UseEffect, High Order Component (hoc), Life cycle methods, ComponentDidMount, etc...'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiRedux/>}
                            title={'Redux'}
                            description={' Connect, Reducer, Action creator, Dispatch, Redux-ducks, MapStateToProps, Redux-form,  DAL,  mapDispatchToProps, etc...'}
                        />
                    </Reveal>





                    <Reveal>
                        <Skill
                            icon={<FaNetworkWired/>}
                            title={'REST API'}
                            description={'Context API, Axios.create,'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiTypescript/>}
                            title={'Type Script'}
                            description={'Basic Types, Classes, Advanced Types, Declaration Merging, Decorators, Enums, Functions, Interfaces, JSX, Mixins,Modules, Namespaces, Symbols, etc...'}
                        />
                    </Reveal>
                    {/*<Reveal>*/}
                    {/*    <Skill*/}
                    {/*        icon={<SiNextdotjs/>}*/}
                    {/*        title={'Next JS'}*/}
                    {/*        description={'Pages & Routes,Dynamic Routes, Layout & Components, Pages Navigation & Redirecting, Styles, Images & Metadata, Fetching Data, SSR & SSG, API Creation, etc...'}*/}
                    {/*    />*/}
                    {/*</Reveal>*/}
                    <Reveal>
                        <Skill
                            icon={<GrNode/>}
                            title={'Node JS (basic)'}
                            description={'Create API, CRUD operations(GET, PUT, UPDATE, DELETE), MongoDB,NPM & Packages, Base Routing, Buffer & Streams, Event Module,Global Objects, File System etc...'}
                        />
                    </Reveal>
                    <Reveal>
                        <Skill
                            icon={<FaGit/>}
                            title={'Git'}
                            description={'Distributed version control system that allows you to create repositories to manage collaborative development and, if necessary, revert to earlier versions of the application.'}
                        />
                    </Reveal>
                    <Reveal>
                        <Skill
                            icon={<SiJest/>}
                            title={'JEST'}
                            description={'Using for testing reducers in SPA. Jasmine.'}
                        />

                    </Reveal>


                    <Reveal>
                        <Skill
                            icon={<RiTeamLine/>}
                            title={'Teamwork'}
                            description={'Project development in a team. Working in an AGILE environment. SCRUM.' +
                                ' Planning, discussion, decision making. Team meetings.\n' +
                            'Review code. Working with GIT. GitLab.'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiHtml5/>}
                            title={'HTML'}
                            description={'IDE (WebStorm, VSCode), Adaptive layout, Semantic HTML, Browsers, DevTools, Responsive layout, SVG, Media (Audio, Video, Maps), Fonts, Forms, etc...'}
                        />
                    </Reveal>
                    <Reveal>
                        <Skill
                            icon={<SiCss/>}
                            title={'CSS'}
                            description={'Angular Material. Selectors, Animation, FlexBox and Grid, Bootstrap, CanIUse, Table layout, WebPack, Media queries, Gulp, Mobile layout, etc...'}
                        />
                    </Reveal>

                    <Reveal>
                        <Skill
                            icon={<DiSass/>}
                            title={'SCSS'}
                            description={' Css preprocessors (Sass, Less)'}
                        /></Reveal>

                    <Reveal>
                        <Skill
                            icon={<SiJirasoftware />}
                            title={'Jira'}
                            description={'Jira. Working in team-based, Agile environment to accomplish objectives by deadlines'}
                        /></Reveal>


                </div>
            </div>
        </div>
    );
}

export default Skills;
