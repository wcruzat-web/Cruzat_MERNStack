import students from "../data/students.json";
import { StudentCard } from "../components/StudentCard";
import { Link } from "react-router-dom";

export default function Students() {
  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-white rounded-xl shadow-md border border-gray-200 text-left">
      {students.map((student) => (
        <StudentCard key={student.id} {...student} />
      ))}
      <Link to="/add-student" className="mt-4 inline-block bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
        Add Student
      </Link>
    </div>
  );
}
