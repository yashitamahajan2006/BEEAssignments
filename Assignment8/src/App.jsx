
import { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {

    // Store student records
    const [students, setStudents] = useState([
        { id: 1, name: "Rahul", age: 22, course: "Java" },
        { id: 2, name: "Priya", age: 21, course: "React" }
    ]);

    // Store form input values
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("Java");

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        if (name.trim() === "" || age === "" || Number(age) <= 0) {
            alert("Please enter valid student details");
            return;
        }

        const newStudent = {
            id: Date.now(),
            name: name,
            age: age,
            course: course
        };

        setStudents([...students, newStudent]);

        // Clear form
        setName("");
        setAge("");
        setCourse("Java");
    };

    return (
        <div className="container">

            <h1>Student Management System</h1>
            <p>Add new students and manage their details.</p>

            <h2>Add New Student</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                >
                    <option value="Java">Java</option>
                    <option value="React">React</option>
                    <option value="Python">Python</option>
                </select>

                <button type="submit">Add Student</button>

            </form>

            <hr />

            <h2>Student List ({students.length})</h2>

            <div className="student-list">
                {students.map((student) => (
                    <StudentCard
                        key={student.id}
                        name={student.name}
                        age={student.age}
                        course={student.course}
                    />
                ))}
            </div>

        </div>
    );
}

export default App;
