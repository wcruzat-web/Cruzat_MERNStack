import { useParams } from "react-router-dom";
import students from "../data/students.json";

export default function StudentDetails({
  name,
  age,
  birthday,
  studentNumber,
  course,
  section,
}) {
  const { id } = useParams();

  const student = students.find((student) => student.id === parseInt(id));

  return (
    <div className="max-w-md mx-auto my-4 p-6 bg-white rounded-xl shadow-md border border-gray-200 text-left">
      <h2 className="text-xl font-bold text-blue-600 mb-4 pb-2 border-b border-gray-200">
        Student Information
      </h2>
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold text-gray-900">ID:</span> {id}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Name:</span>{" "}
          {student.name}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Age:</span>{" "}
          {student.age}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Birthday:</span>{" "}
          {student.birthday}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Student Number:</span>{" "}
          {student.studentNumber}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Course:</span>{" "}
          {student.course}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Section:</span>{" "}
          {student.section}
        </p>
      </div>
    </div>
  );
}
