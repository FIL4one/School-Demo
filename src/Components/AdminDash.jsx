import React, { useEffect } from 'react'
import { useState } from 'react'
import { Card } from 'react-bootstrap'
import { data } from 'react-router-dom';

export default function AdminDash() {
    const [totalStudents, setTotalStudents] = useState(0);
    const [totalTeachers, setTotalTeachers] = useState(0);
    const [totalClasses, setTotalClasses] = useState(0);
    const [totalCourses, setTotalCourses] = useState(0);

    useEffect(() => {
        fetch('http://localhost:5000/students').then((res) => {
            return res.json();
        }).then((data) => {
            setTotalStudents(data.length);
        }).catch(err => console.log(err));
    }, []);

    useEffect(() => {
        fetch('http://localhost:5000/teachers').then((res) => {
            return res.json();
        }).then((data) => {
            setTotalTeachers(data.length);
        }).catch(err => console.log(err));
    }, []);

    useEffect(() => {
        fetch('http://localhost:5000/classes').then((res) => {
            return res.json();
        }).then((data) => {
            setTotalClasses(data.length);
        }).catch(err => console.log(err));
    }, []);

    useEffect(() => {
        fetch('http://localhost:5000/classes').then((res) => {
            return res.json();
        }).then((data) => {
            setTotalCourses(data.length);
        }).catch(err => console.log(err));
    }, []);


    return (
        <div>

            <div className='topBar'
                style={{
                    height: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0px 50px 0px 50px'
                }}>
                <h1>Admin Dashboard</h1>

            </div>

            <div className='card-wraper'
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '20px',
                    marginTop: '70px',
                    padding: '20px'

                }}>
                <Card className='shadow border-0' style={{ width: '45%', minWidth: '300px', backgroundColor: 'white', textAlign: 'center' }}>
                    <Card.Body>
                        <Card.Title>Total Students</Card.Title>
                        <Card.Text>
                            {totalStudents}
                        </Card.Text>
                    </Card.Body>

                </Card>
                <Card className='shadow border-0' style={{ width: '45%', minWidth: '300px', backgroundColor: 'white', textAlign: 'center' }}>
                    <Card.Body>
                        <Card.Title>Total Classes</Card.Title>
                        <Card.Text>
                            {totalClasses}
                        </Card.Text>
                    </Card.Body>

                </Card>


                <Card className='shadow border-0' style={{ width: '45%', minWidth: '300px', backgroundColor: 'white', textAlign: 'center' }}>
                    <Card.Body>
                        <Card.Title>Total Teachers</Card.Title>
                        <Card.Text>
                            {totalTeachers}
                        </Card.Text>
                    </Card.Body>

                </Card>

                <Card className='shadow border-0' style={{ width: '45%', minWidth: '300px', backgroundColor: 'white', textAlign: 'center' }}>
                    <Card.Body>
                        <Card.Title>Total Courses</Card.Title>
                        <Card.Text>
                            {totalCourses}
                        </Card.Text>
                    </Card.Body>

                </Card>
            </div>
        </div>
    )
}
