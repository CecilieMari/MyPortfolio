import Home from "./components/Home/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Aboutme from "./components/Aboutme/Aboutme";
import VietnamBilder from "./components/Photo/vietnamBilder";
import HøstTur from "./components/Photo/HøstTur";
import KontaktMeg from "./components/Kontakt/KontaktMeg";
import Holidaz from "./components/Web/Holidaz";
import Blog from "./components/Blog/Blog";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<Aboutme />} />
          <Route path="/Photo/vietnamBilder" element={<VietnamBilder />} />
          <Route path="/Photo/høstTur" element={<HøstTur />} />
          <Route path="/Kontakt" element={<KontaktMeg />} />
          <Route path="/Web" element={<Holidaz />} />
          <Route path="/Blog" element={<Blog />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
