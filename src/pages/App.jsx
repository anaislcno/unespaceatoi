import { Routes, Route } from "react-router";
import Layout from "../components/Layout/Layout";
import Home from "./Home/Home";
import About from "./About";
import NotFound from "./NotFound";
import Trauma from "./Trauma";
import FAQ from "./FAQ";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<About />} />
        <Route path="*" element={<NotFound />} />
        <Route path="trauma" element={<Trauma />} />
        <Route path="faq" element={<FAQ />} />
      </Route>
    </Routes>
  );
}
