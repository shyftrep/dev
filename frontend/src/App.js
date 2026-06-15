import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import UeberMich from "@/pages/UeberMich";
import HylaEstDefender from "@/pages/HylaEstDefender";
import Karriere from "@/pages/Karriere";
import Termin from "@/pages/Termin";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ueber-mich" element={<UeberMich />} />
            <Route path="/hyla-est-defender" element={<HylaEstDefender />} />
            <Route path="/karriere" element={<Karriere />} />
            <Route path="/termin" element={<Termin />} />
          </Routes>
        </Layout>
        <Toaster position="bottom-right" toastOptions={{ style: { fontFamily: 'Inter, sans-serif' } }} />
      </BrowserRouter>
    </div>
  );
}

export default App;
