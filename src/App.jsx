import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./Home";
import GamesMenu from "./GamesMenu";
import BalloonPop from "./BalloonPop";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path='/games' element={<GamesMenu />} />
      <Route path="/games/balloons" element={<BalloonPop />} />
    </Routes>
  </BrowserRouter>
);


export default App;
