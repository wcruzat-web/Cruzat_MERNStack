import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-content space-x-4">
      <Link to="/">Home</Link>
      <Link to="/students">Students</Link>
    </nav>
  );
}
