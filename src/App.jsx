import "./App.css";
import { Routes, Route } from "react-router";
import MainLayout from "./component/layout/MainLayout";
import Home from "./component/pages/Home";
import Services from "./component/pages/Services";
import Studio from "./component/pages/Studio";
import Work from "./component/pages/Work";
import Contact from "./component/pages/Contact";

function App() {
  return (
    <div className="font-serif">
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </div>
  );
}

export default App;
