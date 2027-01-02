-- Day 13: Student Management Database

-- 1. Create Database
CREATE DATABASE StudentManagement;

USE StudentManagement;

-- 2. Create Students Table
CREATE TABLE Students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(15),
    admission_date DATE
);

-- 3. Create Courses Table
CREATE TABLE Courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(100) NOT NULL,
    duration VARCHAR(50),
    fees DECIMAL(10,2)
);

-- 4. Create Student_Courses Table
CREATE TABLE Student_Courses (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    course_id INT,
    enrollment_date DATE,
    status VARCHAR(30),
    FOREIGN KEY (student_id) REFERENCES Students(student_id),
    FOREIGN KEY (course_id) REFERENCES Courses(course_id),
    UNIQUE (student_id, course_id)
);

-- 5. Insert Student Records
INSERT INTO Students
(first_name, last_name, email, phone, admission_date)
VALUES
('Amit', 'Sharma', 'amit@gmail.com', '9876543210', '2027-01-02'),
('Priya', 'Patil', 'priya@gmail.com', '9876543211', '2027-01-02'),
('Rahul', 'Verma', 'rahul@gmail.com', '9876543212', '2027-01-02');

-- 6. Insert Course Records
INSERT INTO Courses
(course_name, duration, fees)
VALUES
('Java Full Stack', '6 Months', 15000.00),
('Python Programming', '3 Months', 8000.00),
('Web Development', '4 Months', 10000.00);

-- 7. Insert Enrollment Records
INSERT INTO Student_Courses
(student_id, course_id, enrollment_date, status)
VALUES
(1, 1, '2027-01-02', 'Active'),
(2, 2, '2027-01-02', 'Active'),
(3, 1, '2027-01-02', 'Active'),
(1, 3, '2027-01-02', 'Active');

-- 8. Display All Records
SELECT * FROM Students;
SELECT * FROM Courses;
SELECT * FROM Student_Courses;

-- 9. Display Student and Course Details
SELECT
    Students.student_id,
    Students.first_name,
    Students.last_name,
    Courses.course_name,
    Student_Courses.enrollment_date,
    Student_Courses.status
FROM Student_Courses
INNER JOIN Students
ON Student_Courses.student_id = Students.student_id
INNER JOIN Courses
ON Student_Courses.course_id = Courses.course_id;