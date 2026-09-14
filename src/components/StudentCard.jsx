import { Link } from "react-router-dom";

export const StudentCard = ({ id, name, studentNumber, course, section }) => {
  return (
    <div className="max-w-md mx-auto my-4 p-6 bg-white rounded-xl shadow-md border border-gray-200 text-left">
      <h2 className="text-xl font-bold text-blue-600 mb-4 pb-2 border-b border-gray-200">
        Student Information
      </h2>
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold text-gray-900">Name:</span> {name}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Student Number:</span>{" "}
          {studentNumber}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Course:</span> {course}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Section:</span>{" "}
          {section}
        </p>
      </div>
      <Link
        to={`/student/${id}`}
        className="mt-4 inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        See Full Details
      </Link>
      <button></button>
    </div>
  );
};
