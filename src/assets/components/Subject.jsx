export const Subject = ({ subjectCode, subjectName, classSchedule, subjectSchedule }) => {
  return (
    <div className="max-w-md mx-auto my-4 p-6 bg-white rounded-xl shadow-md border border-gray-200 text-left">
      <h2 className="text-xl font-bold text-blue-600 mb-4 pb-2 border-b border-gray-200">
        Subject Details
      </h2>
      <div className="space-y-2 text-gray-700">
        <p><span className="font-semibold text-gray-900">Subject Code:</span> {subjectCode}</p>
        <p><span className="font-semibold text-gray-900">Subject Name:</span> {subjectName}</p>
        <p><span className="font-semibold text-gray-900">Class Schedule:</span> {classSchedule || subjectSchedule}</p>
      </div>
    </div>
  );
};

