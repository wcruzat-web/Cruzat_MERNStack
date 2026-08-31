export const StudentCard = ({ name, age, birthday, studentNumber, course, section }) => {
    return (
      <div className="bg-white p-6 rounded-x1 shadow-lg">
        <p> Name: {name} </p>
        <p> Age: {age} </p>
        <p> Birthday: {birthday} </p>
        <p> Student Number: {studentNumber} </p>
        <p> Course: {course} </p>
        <p> Section: {section} </p>
      </div>
    );
}

