export default function TeacherCard({ name, employeeNumber, department }) {
  return (
    <div className="max-w-md mx-auto my-4 p-6 bg-white rounded-xl shadow-md border border-gray-200 text-left">
      <h2 className="text-xl font-bold text-blue-600 mb-4 pb-2 border-b border-gray-200">
        Teacher Information
      </h2>
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold text-gray-900">Name:</span> {name}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Employee Number:</span>{" "}
          {employeeNumber}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Department:</span>{" "}
          {department}
        </p>
      </div>
    </div>
  );
}
