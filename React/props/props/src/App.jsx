
import Student from './components/Student';
import './App.css';

function App() {
  return (
    <div>

      <h1>KL University - Student Information</h1>

      <Student
        name="Ravi"
        rollNo="101"
        department="CSE"
        year="2nd Year"
      />

      <Student
        name="Priya"
        rollNo="102"
        department="AI&DS"
        year="3rd Year"
      />

      <Student
        name="Kiran"
        rollNo="103"
        department="CS&IT"
        year="1st Year"
      />

    </div>
  );
}

export default App;
