import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const FONT_WEIGHT = {
   subtitle: {min: 100, max: 400,default: 100},
   title: {min: 400, max: 900,default: 400}
}

const renderText =(text:any,className:string, baseWeight=400) => {
     return [...text].map((char,i)=>(
        <span 
           key={i} 
           className={className}
           style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
        >
          {char=== " " ? "\u00A0" : char}
        </span>
    ))
}

const setupTextHover= (container:any,type: keyof typeof FONT_WEIGHT)=>{
   
    if(!container) return;

    const letters = container.querySelectorAll("span");
    const { min, max, default: base } = FONT_WEIGHT[type];

    const animateLetter =(letter: any,weight: any,duration=0.25)=>{
        console.log(letter);
        return gsap.to(letter,{
            duration,
            ease:'power2.out',
            fontVariationSettings: `'wght' ${weight}`
        });
    };

    const handleMouseMove =(e: any)=>{
        const { left } = container.getBoundingClientRect();
        const mouseX = e.clientX - left;

        letters.forEach((letter: any)=>{
            const { left: l, width: w } = letter.getBoundingClientRect();
            const distance = Math.abs(mouseX - (l-left+w/2));       
            const intensity = Math.exp(-(distance **2)/50000);
        
           animateLetter(letter, min+(max-min)*intensity);           
        });
       

    };

    const handleMouseLeave =()=>{
        letters.forEach((letter: any)=>{
            animateLetter(letter,base,0.3);
        });
    };

    container.addEventListener("mousemove",handleMouseMove);
    container.addEventListener("mouseleave",handleMouseLeave);

    return ()=>{
        container.removeEventListener("mousemove",handleMouseMove);
        container.removeEventListener("mouseleave",handleMouseLeave);
    }

};



const Welcome =() =>  { 
    const titleRef = useRef(null);
    const subitleRef = useRef(null);

    useGSAP(() => {
       const titleCleanup= setupTextHover(titleRef.current,'title');
       const subtitleCleanup= setupTextHover(subitleRef.current,'subtitle');

       return ()=>{
        titleCleanup && titleCleanup();
        subtitleCleanup && subtitleCleanup();
       }
    },[]);
    
    return (
      <section id="welcome">
        <p ref={subitleRef}>
            {renderText(
                "Hey, I'm a Praful! Welcome to my", 
                "text-3xl font-georma",
                100)}
        </p>
        <h1 ref={titleRef} className="mt-7">
            {renderText(
                "portfolio", 
                "text-9xl italic font-georma")}
        </h1>

        <div className="small-screen">
            <p>This portfolio is design for desktop/tablet screens only</p>
        </div>
      </section>
    )
  
}

export default Welcome;
