import React from 'react'
import s from './Main.module.scss'
import myPhotoImage from './../assets/image/myPhoto.jpg'
import Reveal from '../common/Components/Reveal/Reveal';
import TypingEffect from '../common/Components/TypingEffect/TypingEffect';
import Tilt from '../common/Components/Tilt/Tilt';
import {Particles, ParticlesProvider} from '@tsparticles/react';
import {loadSlim} from '@tsparticles/slim';



const particlesOptions = {
    fpsLimit: 20,
    interactivity: {
        detectsOn: "window",
        events: {
            onClick: {
                enable: true,
                mode: "push",
            },
            onHover: {
                enable: true,
                mode: "repulse",
            },
            resize: {
                enable: true,
            },
        },
        modes: {
            bubble: {
                distance: 400,
                duration: 3,
                opacity: 0.8,
                size: 40,
            },
            push: {
                quantity: 4,
            },
            repulse: {
                distance: 200,
                duration: 0.4,
            },
        },
    },
    particles: {
        paint: {
            color: {
                value: "#0334f6",
            },
            fill: {
                enable: true,
            },
        },
        links: {
            color: "#ffffff",
            distance: 150,
            enable: true,
            opacity: 0.2,
            width: 1,
        },
        collisions: {
            enable: true,
        },
        move: {
            direction: "none",
            enable: true,
            outModes: "bounce",
            random: false,
            speed: 1,
            straight: false,
        },
        number: {
            density: {
                enable: true,
                width: 1000,
                height: 800,
            },
            value: 80,
        },
        opacity: {
            value: 0.5,
        },
        shape: {
            type: "circle",
        },
        size: {
            value: {min: 1, max: 5},
        },
    },
    detectRetina: true,
}

function Main() {

    const myPhoto = {
        backgroundImage: `url(${myPhotoImage})`,
    };
    return (
        <div id='main' className={s.mainBlock}>
            <ParticlesProvider init={loadSlim}>
                <Particles options={particlesOptions} className={s.particles}/>
            </ParticlesProvider>

            <Reveal effect="fadeTop">
                <div className={s.mainContainer}>
                    <div className={s.text}>
                        <span className={s.greeting}>Hi There</span>
                        <h1>
                            I am &nbsp;
                            <span className={s.nameFamily}>   Raman </span> <span className={s.nameFamily}> Slinka</span>
                        </h1>
                        <div className={s.subtitle}>
                            <TypingEffect text="Frontend Developer"/>
                        </div>
                    </div>

                    <Tilt className="Tilt" max={25}>
                        <div className={s.photo} style={myPhoto} />
                   </Tilt>
                </div>
            </Reveal>
        </div>
    );
}

export default Main;