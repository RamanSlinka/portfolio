import React, {useEffect, useState} from 'react'
import s from './TypingEffect.module.scss'

const SPEED_MS = 200;
const TYPING_DELAY_MS = 2500;
const ERASE_DELAY_MS = 5000;

// Types the text, erases it and starts over.
function TypingEffect({text}) {
    const [{length, erasing}, setState] = useState({length: 0, erasing: false});

    useEffect(() => {
        let delay = SPEED_MS;
        let next = {length: length + (erasing ? -1 : 1), erasing};

        if (!erasing && length >= text.length) {
            delay = ERASE_DELAY_MS;
            next = {length: text.length - 1, erasing: true};
        } else if (erasing && length === 0) {
            next = {length: 0, erasing: false};
        } else if (!erasing && length === 0) {
            delay = TYPING_DELAY_MS;
        }

        const timer = setTimeout(() => setState(next), delay);
        return () => clearTimeout(timer);
    }, [length, erasing, text]);

    return (
        <span>
            {text.slice(0, length)}
            <span className={s.cursor} aria-hidden="true">|</span>
        </span>
    );
}

export default TypingEffect;
