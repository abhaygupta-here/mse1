import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AddHouse from "./pages/AddHouse";
import MyHouses from "./pages/MyHouses";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
    <Navbar />


      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add" element={<AddHouse />} />
        <Route path="/my" element={<MyHouses />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;