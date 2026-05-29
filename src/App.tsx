
import { Contact, Finder, ImageReader, Resume, Safari ,Terminal, TextReader} from "#windows";
import { Welcome,Navbar, Dock, Home } from "#components";
import gsap from 'gsap';
import {Draggable} from 'gsap/Draggable';
gsap.registerPlugin(Draggable);

const App =()=>{
 
    return (
      <main>
       <Navbar />
       <Welcome />
       <Dock />

       <Terminal />
       <Safari />
       <Resume />
       <Finder />
       <TextReader />
       <ImageReader />
       <Contact />
       <Home />
      </main>
    );
 
}
 
export default App;