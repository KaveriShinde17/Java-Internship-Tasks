import { useState } from "react";

function StudentForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [submittedData, setSubmittedData] = useState(null);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate student name
        if (name.trim() === "") {
            setError("Please enter student name.");
            setSubmittedData(null);
            return;
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email.");
            setSubmittedData(null);
            return;
        }

        // Validate course
        if (course === "") {
            setError("Please select a course.");
            setSubmittedData(null);
            return;
        }

        // If all details are valid
        setError("");

        setSubmittedData({
            name: name,
            email: email,
            course: course
        });
    };

    return (
        <div>
            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>
                <label>Student Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                />

                <br /><br />

                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                />

                <br /><br />

                <label>Course:</label>
                <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                >
                    <option value="">Select Course</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="Web Development">
                        Web Development
                    </option>
                </select>

                <br /><br />

                <button type="submit">Register Student</button>
            </form>

            {/* Display validation error */}
            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {/* Display submitted student details */}
            {submittedData && (
                <div>
                    <h2>Submitted Student Details</h2>
                    <p>Name: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                    <p>Course: {submittedData.course}</p>
                </div>
            )}
        </div>
    );
}

export default StudentForm;