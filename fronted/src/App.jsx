import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Authentifier from "./pages/Authentifier";
import Remboursement from "./pages/Remboursement";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/authentifier" element={<Authentifier />} />
      <Route path="/remboursement" element={<Remboursement />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
