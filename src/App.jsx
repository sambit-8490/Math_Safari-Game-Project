import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./Home";
import GamesMenu from "./GamesMenu";
import BalloonPop from "./BalloonPop";
import AdditionGame from "./AdditionGame";
import SubtractionGame from "./SubtractionGame";
import JungleTrain from "./JungleTrain";
import MissingNumber from "./MissingNumber";
import CompareGame from "./CompareGame";
import NumberPath from "./NumberPath";
import NumberTracing from "./NumberTracing";
import NotFound from "./NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path='/games' element={<GamesMenu />} />
      <Route path="/games/balloons" element={<BalloonPop />} />
       <Route path="/games/addition" element={<AdditionGame />} />
       <Route path="/games/subtraction" element={<SubtractionGame />} />
       <Route path="/games/train" element={<JungleTrain />} />
       <Route path="/games/missing" element={<MissingNumber />} />
       <Route path="/games/compare" element={<CompareGame />} />
       <Route path="/games/number-path" element={<NumberPath />} />
       <Route path="/games/tracing" element={<NumberTracing />} />
       <Route path="*" element={<NotFound />} />

    </Routes>
  </BrowserRouter>
);


export default App;
