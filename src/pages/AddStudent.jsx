import { useState } from "react";

export default function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    studentNumber: "",
    course: "",
    yearLevel: "",
    sex: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    setStudent({
      name: e.target.name.value,
      studentNumber: Number(e.target.studentNumber.value),
      course: e.target.course.value,
      yearLevel: Number(e.target.yearLevel.value),
      sex: e.target.sex.value,
    });

    console.log(student);
  }

  return (
    <div className="flex flex-col max-w-4xl mx-auto my-8 p-6 bg-white rounded-xl shadow-md border border-gray-200 justify-center items-center text-left">
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4 w-full">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border border-gray-300 rounded-md py-2 px-4"
        />
        <input
          type="text"
          name="studentNumber"
          placeholder="Student Number"
          className="border border-gray-300 rounded-md py-2 px-4"
        />
        <select
          name="course"
          className="border border-gray-300 rounded-md py-2 px-4"
        >
          <option value="" selected>
            Course
          </option>
          <option value="BSIT">BSIT</option>
          <option value="BSCS">BSCS</option>
        </select>
        <select
          name="yearLevel"
          className="border border-gray-300 rounded-md py-2 px-4"
        >
          <option value="" selected>
            Year Level
          </option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
        </select>
        <select
          name="sex"
          className="border border-gray-300 rounded-md py-2 px-4"
        >
          <option value="" selected>
            Sex
          </option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add Student
        </button>
      </form>

      <div>
        <h2 className="text-xl font-bold text-blue-600 mb-4 pb-2 border-b border-gray-200">
          Student Information
        </h2>
        <p className="text-gray-700">
          <strong>Name:</strong> {student.name}
        </p>
        <p className="text-gray-700">
          <strong>Student Number:</strong> {student.studentNumber}
        </p>
        <p className="text-gray-700">
          <strong>Course:</strong> {student.course}
        </p>
        <p className="text-gray-700">
          <strong>Year Level:</strong> {student.yearLevel}
        </p>
        <p className="text-gray-700">
          <strong>Sex:</strong> {student.sex}
        </p>
      </div>
    </div>
  );
}
