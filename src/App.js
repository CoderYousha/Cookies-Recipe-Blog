import { BrowserRouter, Route, Routes } from "react-router-dom";
import Template from "./pages/Template";
import Aboutus from "./pages/Aboutus";
import CookingTips from "./pages/CookingTips";
import Recipes from "./pages/Recipes";

function App() {
  return (
    <div className="-z-40">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Template />} />
          <Route path="/about-us" element={<Aboutus />} />
          <Route path="/cooking-tips" element={<CookingTips />} />
          <Route path="/recipes" element={<Recipes />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
