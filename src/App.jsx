import { Route, Routes } from "react-router";
import { useState } from "react";
import FullDashboard from "./components/FullDashboard";
import About from "./components/About";
import ComponentsPage from "./components/ComponentsPage";

function App() {
  const [dark, setDark] = useState(false);

  
  return (
    <div>
      <Routes>
        <Route index element={<FullDashboard />} />
        <Route path="/About" element={<About />} />
        <Route path="/Component" element={<ComponentsPage />} />
      </Routes>
    </div>
  );
}

export default App;
