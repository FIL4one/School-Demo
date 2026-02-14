import { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';

export default function TeacherClasses() {
  const [allClasses, setAllClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    // 1. Prothome teachers ar classes data eksathe fetch korchi
    Promise.all([
      fetch('http://localhost:5000/classes').then((res) => { return res.json() }),
      fetch('http://localhost:5000/teachers').then((res) => { return res.json() })
    ]).then(([classesData, teachersData]) => {
      setAllClasses(classesData);
      setTeachers(teachersData);
    }).catch(err => console.log("Data fetch error:", err));
  }, []);


 

  return (
    <div className="p-4">
      <div className="mb-4">
        <h2>Teacher Portal: All Assigned Classes</h2>
        <p className="text-muted">Below is the complete list of classes and their respective teachers.</p>
      </div>

      <Table striped bordered hover responsive className="shadow-sm">
        <thead className="table-primary">
          <tr>
            <th>Class Name</th>
            <th>Subject</th>
            <th>Section</th>
            <th>Assigned Teacher</th>
            <th>Total Students</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length > 0 ? (
            teachers.map((item) => (
              <tr key={item.id}>
                <td className="fw-bold">{item.className || 'Class 10'}</td>
                <td>{item.subject || "General"}</td>
                <td>{item.section || "A"}</td>
                <td className="text-primary fw-semibold">
                  {item.name}
                </td>
                <td>{item.totalStudents || 5}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">No classes found in database.</td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}