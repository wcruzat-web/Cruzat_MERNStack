import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Navbar from "./components/Navbar";
import AddStudent from "./pages/AddStudent";
import Teachers from "./pages/Teacher";
import AddTeacher from "./pages/AddTeacher";

import teachers from "./data/teachers.json";
import students from "./data/students.json";

export default function App() {
  const [teacher, setTeacher] = useState(teachers);

  return (
    <BrowserRouter>
      <nav>
        <Navbar />
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/students" element={<Students />} />
        <Route path="/student/:id" element={<StudentDetails {...students} />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/teachers" element={<Teachers teachers={teacher} />} />
        <Route
          path="/add-teacher"
          element={<AddTeacher teacher={teacher} setTeacher={setTeacher} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
