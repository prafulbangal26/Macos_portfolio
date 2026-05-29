import { dockApps } from "#constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import useWindowsStore from "#store/windos";

const Dock = () => {
    const {openWindow, closeWindow,windows} = useWindowsStore();


    const dockRef = useRef(null);

    useGSAP(()=>{
        const dockcontainer:any= dockRef.current;
        if(!dockcontainer) return;

        const icons = dockcontainer.querySelectorAll(".dock-icon");
        
        const animateIcons = (mouseX:any) => {
            const { left }= dockcontainer.getBoundingClientRect();

            icons.forEach((icon:any) => {
                const {left:iconLeft, width} = icon.getBoundingClientRect();
                const center = iconLeft + width / 2;
                const distance = Math.abs(mouseX - center);
                
                const intensity = Math.exp(-(distance **2)/20000);

                gsap.to(icon,{
                    duration:0.2,
                    ease:"power1.out",
                    scale: 1 + intensity * 0.25,
                    y: -15*intensity
                });
            });

        };

        const handleMouseMove = (e:any) => {
            const { left } = dockcontainer.getBoundingClientRect();
          
            animateIcons(e.clientX - left);
        };

        const resetIcons = () => {
           
            icons.forEach((icon:any) => 
                
                gsap.to(icon,  {
                    duration:0.3,
                    ease:"power1.out",
                    scale:1,
                    y:0
                }),
            );  
            };
        dockcontainer.addEventListener("mousemove", handleMouseMove);
        dockcontainer.addEventListener("mouseleave", resetIcons);

        return () => {
            dockcontainer.removeEventListener("mousemove", handleMouseMove);
            dockcontainer.removeEventListener("mouseleave", resetIcons);
        };

    },[]);

  

    const toggleApp = (app:any) => {
       
        if(!app.canOpen) return;

        const window = windows[app.id];

        if(window && window.isOpen){
            closeWindow(app.id);
        } else {
            openWindow(app.id);
        }
        console.log(windows);
    };
  return (
   <section id="dock">
        <div className="dock-container" ref={dockRef}>
           {dockApps.map(({id, name, icon,canOpen}) => (
            <div key={id} className="relative flex justify-center" >
                <button
                    type="button"
                    className="dock-icon"
                    aria-label={name}
                    data-tooltip-id="dock-tooltip"
                    data-tooltip-content={name}
                    data-tooltip-delay-show={150}
                    disabled={!canOpen}
                    onClick={() => toggleApp({id,canOpen})}
                    >
                      <img 
                         src={`images/${icon}`} 
                         alt={name}
                         loading="lazy" 
                         className={canOpen ? "" : "opacity-60"} 
                      />

                </button>
                <Tooltip id="dock-tooltip" place="top" className="tooltip"/>
            </div>
           ))}        
        </div>
   </section>
  )
}

export default Dock;