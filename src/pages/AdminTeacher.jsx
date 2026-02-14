import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form } from 'react-bootstrap';


export default function AdminTeacher() {
    const [teachers, setTeachers] = useState([]);
    const [show, setShow] = useState(false);
    const [newTeacher, setNewTeacher] = useState({ name: '', email: '', subject: '', password: '' });


    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    const getTeachers = () => {
        fetch('http://localhost:5000/teachers')
            .then(res => res.json())
            .then(data => setTeachers(data));
    }
    useEffect(() => {
        getTeachers();
    }, []);



    const handleAddTeacher = () => {
        if (!newTeacher.name || !newTeacher.email || !newTeacher.password) {
            return alert('Name, Email and Password are required!')
        }


        const userData = {
            email: newTeacher.email,
            password: newTeacher.password,
            role: 'teacher'
        };

        fetch('http://localhost:5000/users',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            }).then(res => res.json())
            .then((saveUser) => {
                //teacher create profile information
                const teacherWithUserId = {
                    name: newTeacher.name,
                    email: newTeacher.email,
                    subject: newTeacher.subject,
                    userId: saveUser.id,
                    role: 'teacher'
                };

                fetch('http://localhost:5000/teachers', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(teacherWithUserId)
                }).then(() => {
                    getTeachers();
                    handleClose();
                    alert('Teacher and User account both created!')
                });
            })

    }


    const handleDelete = (teacherId, userId) => {
        if (window.confirm('Are you sure to delete?')) {
            fetch(`http://localhost:5000/teachers/${teacherId}`, { method: 'DELETE' })
                .then(() => {
                    fetch(`http://localhost:5000/users/${userId}`, { method: 'DELETE' }).then(() => {
                        getTeachers();
                        alert('Teacher and User account deleted successfully')
                    });
                });
        }
    };


    return (
        <div className="p-4">
            <div className="d-flex justify-content-between mb-3">
                <h3>Teachers Details</h3>
                <Button variant="success" onClick={handleShow}>+ Add Teacher</Button>
            </div>

            <Table striped bordered hover>
                <thead className='table-primary'>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Action</th>

                    </tr>
                </thead>
                <tbody>
                    {teachers.map((t) => (
                        <tr key={t.id}>
                            <td>{t.id}</td>
                            <td>{t.name}</td>
                            <td>{t.email}</td>
                            <td>{t.subject}</td>
                            <td><Button variant='danger' size='sm' onClick={() => handleDelete(t.id, t.userId)}>Delete</Button></td>
                        </tr>
                    ))}
                </tbody>
            </Table>


            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add New Teacher</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control type='text' placeholder='Enter Name' onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type='email' placeholder='Enter Email' onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Subject</Form.Label>
                            <Form.Control type='text' placeholder='Enter Subject' onChange={(e) => setNewTeacher({ ...newTeacher, subject: e.target.value })} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control type='password' placeholder='Enter Password for this teacher' onChange={(e) => setNewTeacher({ ...newTeacher, password: e.target.value })} />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant='secondary' onClick={handleClose}>Cancle</Button>
                    <Button variant='primary' onClick={handleAddTeacher}>Add Teacher</Button>
                </Modal.Footer>


            </Modal>
        </div>
    );
}