import Home from "./components/Home/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Aboutme from "./components/Aboutme/Aboutme";
import VietnamBilder from "./components/Photo/vietnamBilder";
import HøstTur from "./components/Photo/HøstTur";
import KontaktMeg from "./components/Kontakt/KontaktMeg";
import Holidaz from "./components/Web/Holidaz";
import Blog from "./components/Blog/Blog";
import BlogPost from "./components/Blog/BlogPost";
import Prosjekter from "./components/Prosjekter/Prosjekter";
import StenematGlede from "./components/Web/StenematGlede";
import ShrDesignbyra from "./components/Web/ShrDesignbyra";
import BergenBymuseum from "./components/Web/BergenBymuseum";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Aboutme />} />
          <Route path="/photo/vietnambilder" element={<VietnamBilder />} />
          <Route path="/photo/høsttur" element={<HøstTur />} />
          <Route path="/kontakt" element={<KontaktMeg />} />
          <Route path="/prosjekter" element={<Prosjekter />} />
          <Route path="/web" element={<Holidaz />} />
          <Route path="/web/holidaz" element={<Holidaz />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/web/stenematglede" element={<StenematGlede />} />
          <Route path="/web/shrdesignbyra" element={<ShrDesignbyra />} />
          <Route path="/web/bergenbymuseum" element={<BergenBymuseum />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
