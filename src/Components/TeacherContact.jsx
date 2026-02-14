import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';

export default function TeacherContact() {
    const [teachers, setTeachers] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/teachers')
            .then(res => res.json())
            .then(data => setTeachers(data));
    }, []);

    return (
        <div className="p-4">
            <div className="d-flex justify-content-between mb-3">
                <h3>Teachers Details</h3>
            </div>
            <Table striped bordered hover>
                <thead className='table-primary'>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Subject</th>
                        <th>Contact</th>

                    </tr>
                </thead>
                <tbody>
                    {teachers.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.subject}</td>
                            <td>{item.contact}</td>

                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
}