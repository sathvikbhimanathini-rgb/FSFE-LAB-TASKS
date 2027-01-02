
function Student(props) {
  return (
    <div className="student">

      <h2>Student Details</h2>

      <p>Name: {props.name}</p>

      <p>Roll Number: {props.rollNo}</p>

      <p>Department: {props.department}</p>

      <p>Year: {props.year}</p>

    </div>
  );
}

export default Student;
