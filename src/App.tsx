import { useEffect } from "react";
import Geoapi from "./Api/Geoapi";
import Info from "./Info";
import Map from "./map/Map";
const App = () => {
  useEffect(() => {
    document.body.classList.add("ready");
  }, []);
  return (
    <div className="min-h-screen  bg-gray-50 dark:bg-gray-900  text-gray-600 dark:text-gray-100 p-5 ">
      <Geoapi />
      <main className="animate-fadeIn">
        <Info />
        <Map />
      </main>
    </div>
  );
};

export default App;
