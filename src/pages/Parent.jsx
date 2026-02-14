import { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import TeacherContact from '../Components/TeacherContact';
import { useNavigate } from 'react-router-dom';


export default function Parent() {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();


    const getData = () => {
        fetch('http://localhost:5000/students').then((res) => {
            return res.json();
        }).then((data) => {
            console.log('Data Fetching:', data);
            setStudents(data)
        }).catch((err) => {
            console.log('Somthing wrong:', err);
        })
    }

    useEffect(() => {
        getData();
    }, []);


    return (
        <>

            <TeacherContact />
            <div className="p-4">
                <div className="d-flex justify-content-between mb-3">
                    <h3>Students Details</h3>
                </div>
                <Table striped bordered hover>
                    <thead className='table-primary'>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Class</th>
                            <th>Roll</th>
                            <th>Grade</th>

                        </tr>
                    </thead>
                    <tbody>
                        {students.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item._class}</td>
                                <td>{item.roll}</td>
                                <td>{item.grade}</td>

                            </tr>
                        ))}
                    </tbody>
                </Table>
                <div className="pt-3 border-top mt-auto">
                    <button onClick={() => navigate('/')} className="btn btn-danger w-100">Logout</button>
                </div>
            </div>
        </>
    );
}