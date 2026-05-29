import { WindowControls } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowsStore from "#store/windos";
import { clsx } from "clsx";
import { Search } from "lucide-react";

const Finder = () => {
    const { openWindow } = useWindowsStore();

    const { setActiveLocation,activeLocation } = useLocationStore();

    const renderList = (name:any,items:any) =>(
         <div>
            <h3>{name}</h3>
                <ul>
                    {
                    items.map((item:any) => (
                        <li key={item.id} onClick={ () =>
                                setActiveLocation(item)
                            } className={clsx(item.id=== activeLocation.id ?"active": "non-active")}>
                            <img src={item.icon} alt={item.name} className="w-4" />
                               <p className="text-sm font-medium truncate">{item.name}</p>
                            </li>
                        ))
                    }
                </ul>
            </div>
        );

    const openItem = (item:any) => {
        if(item.fileType === "pdf") return openWindow("resume");
        if(item.kind === "folder") return setActiveLocation(item);
        if(["fig","url"].includes(item.fileType) && item.href)
            return window.open(item.href, "_blank");
        if(item.fileType === "txt") return openWindow("txtfile", item);
        if(item.fileType === "img") return openWindow("imgfile", item);
    };

  return (
    <>
    <div id="window-header">
       <WindowControls target="finder"/>
       <Search className="icon" />
    </div>
    <div className="bg-white flex h-full">
        <div className="sidebar">
           {renderList("Favorites", Object.values(locations))}
           {renderList("Work", locations.work.children)}
        </div>
        <ul className="content">
            {activeLocation.children?.map((item:any) => (
                <li key={item.id} 
                    className={item.position}
                    onClick={() => openItem(item)}
                    >
                    <img src={item.icon} alt={item.name} />
                    <p>{item.name}</p>
                </li>
            ))}
        </ul>
    </div>
    
   
    </>
  )
}

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;

function useWindowState(): { openWindow: any; } {
        throw new Error("Function not implemented.");
    }
