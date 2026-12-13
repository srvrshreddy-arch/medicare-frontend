import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import VoiceAssistant from "./components/VoiceAssistant";
import Home from "./pages/home";
import Doctors from "./pages/doctors";
import Dashboard from "./pages/dashboard";
import Login from "./pages/login";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <VoiceAssistant />
    </BrowserRouter>
  );
}

export default App;
