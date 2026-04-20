import "./App.css";
import { Routes, Route } from "react-router-dom";
import ChatPage from "./Pages/ChatPage";
import LoginPage from "./Pages/LoginPage";
import LandingPage from "./Pages/LandingPage";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/chats" element={<ChatPage />} />
      </Routes>
    </div>
  );
}

export default App;
