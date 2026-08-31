import { StudentCard } from "./assets/components/StudentCard";
import { Subject } from "./assets/components/Subject";

export default function App() {
  const studentData = {
    name: "Cy",
    age: 20,
    birthday: "November 14, 2005",
    studentNumber: "202400456",
    course: "BSIT",
    section: "7",
  };
  const subjectData = {
    subjectCode: "DCIT26",
    subjectName: "Application Development and Emerging Technologies",
    subjectSchedule: "Monday, 5:00PM-7:00PM",
  };
  return (
    <div className="App">
      <StudentCard {...studentData} />
      <Subject {...subjectData} />
    </div>
  );
}
