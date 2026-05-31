import { useEffect, useRef, useState } from "react";
/**
 * Wraps children with a scroll-triggered "silky entrance" animation.
 * Re-fires every time the element re-enters the viewport so the user
 * sees the robot arrive each time they scroll back to the section.
 */
export function InView({ children, fx = "up", className = "", style, delay = 0, once = false, }) {
    const ref = useRef(null);
    const [active, setActive] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const obs = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    setActive(true);
                    if (once)
                        obs.disconnect();
                }
                else if (!once) {
                    setActive(false);
                }
            }
        }, { threshold: 0.18, rootMargin: "0px 0px -10% 0px" });
        obs.observe(el);
        return () => obs.disconnect();
    }, [once]);
    return (<div ref={ref} className={`${active ? `in-view-active fx-${fx}` : "in-view-init"} ${className}`} style={{ ...style, animationDelay: delay ? `${delay}ms` : undefined }}>
      {children}
    </div>);
}
