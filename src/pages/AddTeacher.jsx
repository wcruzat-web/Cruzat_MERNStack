import { useState } from "react";

import { useNavigate } from "react-router-dom";

export default function AddTeacher({ teacher, setTeacher }) {
  const [name, setName] = useState("");
  const [employeeNumber, setEmployeeNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [sex, setSex] = useState("");

  const navigate = useNavigate();
  

  const handleSubmit = (e) => {
    e.preventDefault();

    const setTeach = {
      id: teacher.length + 1,
      name,
      employeeNumber,
      department,
      specialization,
      sex,
    };

    setTeacher([...teacher, setTeach]);
    navigate("/teachers");
  };

  return (
    <div className="flex flex-col max-w-4xl mx-auto my-8 p-6 bg-white rounded-xl shadow-md border border-gray-200 justify-center items-center text-left">
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4 w-full">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-md py-2 px-4"
        />
        <input
          type="text"
          placeholder="Employee Number"
          value={employeeNumber}
          onChange={(e) => setEmployeeNumber(e.target.value)}
          className="border border-gray-300 rounded-md py-2 px-4"
        />
        <select
          name="department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="border border-gray-300 rounded-md py-2 px-4"
        >
          <option value="">Department</option>
          <option value="DIT">DIT</option>
          <option value="DIET">DIET</option>
          <option value="BFC">BFC</option>
        </select>
        <select
          className="border border-gray-300 rounded-md py-2 px-4"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
        >
          <option value="">Specialization</option>
          <option value="Programming">Programming</option>
          <option value="Networking">Networking</option>
          <option value="Database">Database</option>
        </select>
        <select
          className="border border-gray-300 rounded-md py-2 px-4"
          value={sex}
          onChange={(e) => setSex(e.target.value)}
        >
          <option value="">Sex</option>
          <option className="" value="Male">
            Male
          </option>
          <option value="Female">Female</option>
        </select>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
