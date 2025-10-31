import "./App.css";
import "./Pages/Landing";
import Landing from "./Pages/Landing";
import Map from "./Pages/Map";
import Intro from "./Pages/Intro";
import Year from "./Pages/Year";
import Mount1 from "./Pages/Mount-1";
import Mount3 from "./Pages/Mount-3";
import Mount2edit from "./Pages/Mount-2-edit";

function App() {
  return (
    <>
      <div class="content-center">
        <Landing />
        <Intro />
        {/* <Transition /> */}
        <Map />
        <Mount1 />
        <Mount2edit />
        <Mount3 />
        {/* <Mount2Edit /> */}
        <Year />
      </div>
    </>
  );
}

export default App;
