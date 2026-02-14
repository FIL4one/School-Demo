import React, { useEffect, useState } from 'react';
import { Table, Button, Form } from 'react-bootstrap';

export default function TeacherGrades() {
  const [students, setStudents] = useState([]);

  const getData = () => {
    fetch('http://localhost:5000/students').then((res) => {
      return res.json();
    }).then((data) => {
      console.log('Database theke data asche:', data);
      setStudents(data)
    }).catch((err) => {
      console.log('Bhul hocche:', err);
    })
  }

  useEffect(() => {
    getData();
  }, []);

  const handleUpdateGrade = (id) => {
    const newGrade = prompt("Enter New Grade (A+, A, B etc.):");

    if (newGrade) {
      fetch(`http://localhost:5000/students/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade: newGrade })
      })
        .then(res => res.json())
        .then(() => {
          getData();
          alert("Grade Updated Successfully!");
        });
    }
  };



  return (
    <div className="p-4">
      <h3 className="mb-4">Update Student Grades</h3>
      <Table striped bordered hover responsive>
        <thead className="table-info">
          <tr>
            <th>Student Name</th>
            <th>Current Grade</th>

            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((result) => (
            <tr key={result.id}>
              <td>{result.name}</td>
              <td>{result.grade || ""}</td>
              <td>
                <Button variant="success" size="sm" onClick={() => handleUpdateGrade(result.id)}>
                  Update
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}