let students = [
    { name: "Amit", age: 20 },
    { name: "Priya", age: 21 },
    { name: "Rahul", age: 19 }
];

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentAge = document.getElementById("studentAge");
const searchInput = document.getElementById("searchInput");
const studentList = document.getElementById("studentList");

// Display student records
function displayStudents(studentArray) {

    studentList.innerHTML = "";

    // map() method
    studentArray.map(function(student) {

        const card = document.createElement("div");
        card.className = "student-card";

        const name = document.createElement("p");
        name.textContent = "Name: " + student.name;

        const age = document.createElement("p");
        age.textContent = "Age: " + student.age;

        card.appendChild(name);
        card.appendChild(age);

        studentList.appendChild(card);
    });

    // reduce() method
    const totalAge = studentArray.reduce(function(total, student) {
        return total + student.age;
    }, 0);

    const summary = document.createElement("p");
    summary.textContent =
        "Students shown: " + studentArray.length +
        " | Total age: " + totalAge;

    studentList.appendChild(summary);
}

// Form submission event
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const age = Number(studentAge.value);

    if (name !== "" && age > 0) {

        students.push({
            name: name,
            age: age
        });

        displayStudents(students);
        studentForm.reset();
    }
});

// Search and filter students
searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    // filter() method
    const filteredStudents = students.filter(function(student) {
        return student.name.toLowerCase().includes(searchText);
    });

    displayStudents(filteredStudents);
});
// Get API elements
const loadApiBtn = document.getElementById("loadApiBtn");
const apiStudentList = document.getElementById("apiStudentList");

// Async function to fetch API data
async function loadApiStudents() {

    apiStudentList.textContent = "Loading student data...";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch student data");
        }

        const studentsData = await response.json();

        apiStudentList.innerHTML = "";

        studentsData.map(function(student) {

            const card = document.createElement("div");
            card.className = "student-card";

            const name = document.createElement("p");
            name.textContent = "Name: " + student.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + student.email;

            card.appendChild(name);
            card.appendChild(email);

            apiStudentList.appendChild(card);
        });

    } catch (error) {

        apiStudentList.textContent = "Error: " + error.message;

    }
}

// Button click event
loadApiBtn.addEventListener("click", loadApiStudents);