import './App.css';
import Student from './Components/Student';

function App() {

    return (
        <div className="container">

            <h1>Student Information</h1>

            <h2>Welcome to React!</h2>

            <Student
                name="Sathvik"
                department="Computer Science"
                subject="Full Stack Development"
            />

            <Student
                name="Shreyon"
                department="Information Technology"
                subject="Data Structures"
            />

            <button>Submit</button>

        </div>
    );
}

export default App;