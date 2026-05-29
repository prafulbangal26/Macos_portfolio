import useWindowsStore from "#store/windos";
import { useGSAP } from "@gsap/react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

const WindowWrapper = (Component:any, windowKey:any) => {

    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowsStore();
        const { isOpen, zIndex} = windows[windowKey];
        const ref = useRef(null);

        useGSAP(() => {
            const el:any = ref.current;
            if(!isOpen || !el) return;

            el.style.display = 'block';

            gsap.fromTo(
                el, 
                {scale:0.8, opacity:0, y:40}, 
                {duration:0.2, scale:1, opacity:1, ease:"power3.out"});

        },[isOpen]);

        useGSAP(() => {
            const el:any = ref.current;
            if(!el) return;

            const [instance] = Draggable.create(el, {
                onPress: () => focusWindow(windowKey)
            });

            return () => instance.kill();
        }, []);

        useLayoutEffect(() => {
            const el:any = ref.current;
            if(!el) return;
            el.style.display = isOpen ? 'block' : 'none';
        }, [isOpen]);

        return (
        <section 
            id={windowKey} 
            ref={ref}
            style={{ zIndex}}
            className="absolute"
            >
                <Component {...props} />
        </section>

        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;

    return Wrapped;
}
  

export default WindowWrapper