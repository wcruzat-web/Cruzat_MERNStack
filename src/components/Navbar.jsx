import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-center items-center space-x-25">
      <Link to="/">Home</Link>
      <Link to="/students">Students</Link>
      <Link to="/add-student">Add Student</Link>
      <Link to="/teachers">Teachers Lists</Link>
      <Link to="/add-teacher">Add Teacher</Link>
    </nav>
  );
}
