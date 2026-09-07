import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Navbar from "./components/Navbar";
import students from "./data/students.json";

export default function App() {

  return (
    <BrowserRouter>
       <nav>
        <Navbar />
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/student/:id" element={<StudentDetails {...students} />} />
      </Routes>

   
    </BrowserRouter>
  );
}
