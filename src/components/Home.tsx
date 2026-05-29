import { locations } from "#constants";
import useLocationStore from "#store/location";
import useWindowsStore from "#store/windos";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import Draggable from "gsap/Draggable";

const projects = locations.work?.children ?? [];

const Home = () => {
    const { openWindow } = useWindowsStore();

    const { setActiveLocation } = useLocationStore();

    const handleOpenProjectFinder = (project:any) => {       
        setActiveLocation(project);
        openWindow("finder");
    };

    useGSAP(() => {
        Draggable.create(".folder");
    },[]);

    return (
        <section id="home">
            <ul>
                {projects.map((project:any) => (
                    <li 
                    key={project.id}
                    className={clsx("group folder",project.windowPosition)}
                    onDoubleClick={() => handleOpenProjectFinder(project)}
                    >
                        <img src="/images/folder.png" alt={project.name}  />
                        <p>{project.name}</p>
                    </li>
                ))};
            </ul>
        </section>
    )
}

export default Home