import React, {useEffect, useRef, useState} from 'react'
import s from './Reveal.module.scss'

// Plays an entrance animation once, when the block first scrolls into view.
// effect: 'zoom' | 'fadeTop'
function Reveal({effect = 'zoom', children}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                setVisible(true);
                observer.disconnect();
            }
        });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`${s.reveal} ${visible ? s[effect] : s.hidden}`}>
            {children}
        </div>
    );
}

export default Reveal;
