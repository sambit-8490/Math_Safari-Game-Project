import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./Home";
import GamesMenu from "./GamesMenu";
import BalloonPop from "./BalloonPop";
import AdditionGame from "./AdditionGame";
import SubtractionGame from "./SubtractionGame";
const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path='/games' element={<GamesMenu />} />
      <Route path="/games/balloons" element={<BalloonPop />} />
       <Route path="/games/addition" element={<AdditionGame />} />
       <Route path="/games/subtraction" element={<SubtractionGame />} />
    </Routes>
  </BrowserRouter>
);


export default App;
