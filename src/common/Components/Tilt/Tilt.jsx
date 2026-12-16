import React, {useRef} from 'react'

const PERSPECTIVE = 1000;
const SCALE = 1.1;
const TRANSITION = 'transform 1000ms cubic-bezier(.03,.98,.52,.99)';

// Tilts its content towards the cursor. max: maximum tilt range in degrees.
function Tilt({max = 35, className, children}) {
    const ref = useRef(null);
    const rect = useRef(null);

    const onMouseEnter = () => {
        // measured before tilting, the transform changes the bounding box
        rect.current = ref.current.getBoundingClientRect();
    };

    const onMouseMove = (e) => {
        if (!rect.current) return;
        const {left, top, width, height} = rect.current;
        const x = Math.min(Math.max((e.clientX - left) / width, 0), 1);
        const y = Math.min(Math.max((e.clientY - top) / height, 0), 1);
        const rotateX = (y - 0.5) * max;
        const rotateY = (0.5 - x) * max;
        ref.current.style.transform =
            `perspective(${PERSPECTIVE}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${SCALE})`;
    };

    const onMouseLeave = () => {
        rect.current = null;
        ref.current.style.transform = '';
    };

    return (
        <div ref={ref}
             className={className}
             style={{transition: TRANSITION}}
             onMouseEnter={onMouseEnter}
             onMouseMove={onMouseMove}
             onMouseLeave={onMouseLeave}>
            {children}
        </div>
    );
}

export default Tilt;
