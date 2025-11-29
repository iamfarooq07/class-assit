import { Route, Routes } from "react-router";
import { useState } from "react";
import FullDashboard from "./components/FullDashboard";
import About from "./components/About";
import ComponentsPage from "./components/ComponentsPage";

function App() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-all">
        {/* DARK MODE TOGGLE BUTTON */}

        {/* ROUTES */}
        <Routes>
          <Route index element={<FullDashboard />} />
          <Route path="/About" element={<About />} />
          <Route path="/Component" element={<ComponentsPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
