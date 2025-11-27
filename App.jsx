import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./components/pages/Signup";
import Login from "./components/pages/Login";
import CameraPage from "./components/pages/Camera";
import ProfilePage from "./components/pages/Profile";
import Transaction from "./components/pages/Transaction"


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/camera" element={<CameraPage />} />
        <Route path="/ProfilePage" element={<ProfilePage />} />
<Route path="/Transaction" element={<Transaction />} />
     
      </Routes>
    </Router>
  );
}

export default App;


