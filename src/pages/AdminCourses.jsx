import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);


  const getCourses = () => {
    fetch('http://localhost:5000/courses')
      .then((res) => {
        return res.json()
      })
      .then((data) => setCourses(data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    getCourses();
  }, []);



  const handleAddCourse = () => {
    const courseCode = prompt("Enter Course Code (e.g., MAT101):");
    if (!courseCode) return;

    const courseName = prompt("Enter Course Name:");
    if (!courseName) return;

    const teacher = prompt("Enter Assigned Teacher Name:");
    if (!teacher) return;

    const newCourse = { courseCode, courseName, teacher };

    fetch('http://localhost:5000/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCourse)
    }).then(() => {
      getCourses(); 
      alert("Course Added Successfully!");
    });
  };

 
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      fetch(`http://localhost:5000/courses/${id}`, { method: 'DELETE' })
        .then(() => getCourses());
    }
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Subjects / Courses</h3>
        <Button variant="success" onClick={handleAddCourse}>+ Add New Course</Button>
      </div>

      <Table striped bordered hover responsive>
        <thead className="table-primary">
          <tr>
            <th>Course ID</th>
            <th>Course Name</th>
            <th>Assigned Teacher</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>#{course.courseCode}</td>
              <td>{course.courseName}</td>
              <td>{course.teacher}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete(course.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}