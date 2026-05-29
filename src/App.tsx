
import Terminal from "#windows/Terminal";
import { Welcome,Navbar, Dock } from "./components";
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
      </main>
    );
 
}
 
export default App;