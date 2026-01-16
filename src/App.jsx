import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import Auth from "./components/Auth";
import 'bootstrap/dist/css/bootstrap.min.css';
import CrimeReport from "./components/CrimeReport";
import Help from "./components/Help";
import About from "./components/About";
import "./App.css";



function App() {
  return (
    <BrowserRouter>

      <Topbar />

      <div className="d-flex">
        <Sidebar />
      
        <div className="p-4 w-100">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/crime-report" element={<CrimeReport />} />
            <Route path="/help" element={<Help />} />
            <Route path="/about" element={<About />} />

          </Routes>
        </div>
      
       
              </div   >   

    </BrowserRouter>
  );
}

export default App;
