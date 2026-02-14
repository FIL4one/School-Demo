import React, { useEffect } from 'react'
import { useState } from 'react'
import { Card, Col, Container, Form, Button, Row, Table } from 'react-bootstrap'

export default function AdminSections() {
    const [sectionName, setSectionName] = useState('');
    const [classId, setClassId] = useState('');
    const [classes, setClasses] = useState([]);
    const [sections, setSections] = useState([]);



    const getData = async () => {
        try {
            const [classRes, secRes] = await Promise.all([
                fetch('http://localhost:5000/classes'),
                fetch('http://localhost:5000/sections')
            ]);
            setClasses(await classRes.json());
            setSections(await secRes.json());
        } catch (error) {
            console.error('Fetch Error');
        }
    }

    useEffect(() => {
        getData();
    }, []);


    const handleAddSection = async (e) => {
        e.preventDefault();
        await fetch('http://localhost:5000/sections', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sectionName, classId
            })
        });
        setSectionName('');
        setClassId('');
        getData();
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await fetch(`http://localhost:5000/sections/${id}`, { method: 'DELETE' });
            getData();
        }
    }




    return (
        <Container className='container mt-4'>
            <h2 className='mb-4 text-primary'>Section Management</h2>

            {/* form section */}
            <Card className='p-4 shadow-sm mb-5 border-0 bg-light'>
                <Form onSubmit={handleAddSection}>
                    <Row>
                        {/* class section dropdown */}
                        <Col md={5}>
                            <Form.Group className='mb-3'>
                                <Form.Label className='fw-bold text-secondary'>Select Class</Form.Label>
                                <Form.Select required
                                    value={classId}
                                    onChange={(e) => setClassId(e.target.value)}
                                >
                                    <option value="">-- Choose Class --</option>
                                    {classes.map(cls => (
                                        <option key={cls.id} value={cls.id}>{cls.className}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* section name input */}
                        <Col md={5}>
                            <Form.Group className='mb-3'>
                                <Form.Label className='fw-bold text-secondary'>Section Name</Form.Label>
                                <Form.Control type="text" placeholder="e.g. Science, Commerce or A, B" required value={sectionName}
                                    onChange={(e) => setSectionName(e.target.value)} />
                            </Form.Group>
                        </Col>

                        {/* submit button */}
                        <Col md={2} className='d-flex align-items-end'>
                            <Button variant="primary" type="submit" className="w-100 mb-3 shadow-sm">Add Section</Button>
                        </Col>
                    </Row>
                </Form>
            </Card>



            {/* Table res */}
            <div className="table-responsive shadow-sm">
                <Table hover className="bg-white">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Section Name</th>
                            <th>Class Name</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sections.length > 0 ? (
                            sections.map((sec, index) => {
                                // Section-er classId diye asol class name khuje ber kora
                                const cls = classes.find(c => String(c.id) === String(sec.classId));
                                return (
                                    <tr key={sec.id}>
                                        <td>{index + 1}</td>
                                        <td>{sec.sectionName}</td>
                                        <td>{cls ? cls.className : 'N/A'}</td>
                                        <td><Button variant="danger" size="sm" onClick={() => handleDelete(sec.id)}>Delete</Button></td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center text-muted">No sections added yet.</td>
                            </tr>
                        )}
                    </tbody>

                </Table>
            </div>



        </Container>
    )
}
