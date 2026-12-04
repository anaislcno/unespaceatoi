import { Routes, Route } from "react-router";
import Layout from "../components/Layout/Layout";
import Home from "./Home/Home";
import About from "./About/About";
import NotFound from "./NotFound";
import Trauma from "./Trauma/Trauma";
import FAQ from "./Faq/Faq";
import Contact from "./Contact/Contact";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<About />} />
        <Route path="*" element={<NotFound />} />
        <Route path="trauma" element={<Trauma />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        {/* <Route path="accessibilite" element={<Accessibility />} /> */}
        {/* <Route path="politique-de-confidentialite" element={<PrivacyPolicy />} /> */}
      </Route>
    </Routes>
  );
}
