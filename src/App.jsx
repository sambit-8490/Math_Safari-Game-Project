import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./Home";
import GamesMenu from "./GamesMenu";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path='/games' element={<GamesMenu />} />
    </Routes>
  </BrowserRouter>
);


export default App;
