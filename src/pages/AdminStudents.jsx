import React, { useEffect, useState } from 'react'
import { Form } from 'react-bootstrap';

export default function AdminStudents() {
  const [data, setData] = useState({
    classes: [],
    sections: [],
    parents: [],
    students: []
  });


  //Form state 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    classId: '',
    sectionId: '',
    parentId: ''
  })

  //Section dropdown filter
  const [filterSection, setFilterSection] = useState([]);


  //fetch all data
  const fetchAllData = async () => {
    try {
      const [c, s, p, st] = await Promise.all([
        fetch('http://localhost:5000/classes').then(res => res.json()),
        fetch('http://localhost:5000/sections').then(res => res.json()),
        fetch('http://localhost:5000/parents').then(res => res.json()),
        fetch('http://localhost:5000/students').then(res => res.json()),
      ])
      setData({ classes: c, sections: s, parents: p, students: st });
    } catch (error) {
      console.error('Data load error', error);
    }
  }

  useEffect(() => {
    fetchAllData();
  }, []);


  //class select e section filter
  const handleClassChange = (e) => {
    const cId = e.target.value;
    setFormData({ ...formData, classId: cId, sectionId: '' })//class bodlale poro section mochee jaba

    const relevent = data.sections.filter(sec => sec.classId === cId);
    setFilterSection(relevent);
  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      //setp A: user table a logine table banano
      const userRes = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          role: 'student'
        })
      });
      const newUser = await userRes.json();

      //step B: student section a profile banano(userID link soho)
      await fetch('http://localhost:5000/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          userId: newUser.id,
          classId: formData.classId,
          sectionId: formData.sectionId,
          parentId: formData.parentId
        })
      });


      alert('Student registered and user account created successfull!');
      fetchAllData();
      setFormData({ name: '', email: '', password: '', classId: '', sectionId: '', parentId: '' })

    } catch (error) {
      console.error('Something want wrong!');
    }
  }



  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Student Management</h2>

      {/* --- Unified Form Start --- */}
      <div className="card p-4 shadow-sm mb-5">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Basic Details */}
            <div className="col-md-4">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Email (Login)</label>
              <input type="email" className="form-control" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
            </div>

            {/* Class & Section (Hierarchy Logic) */}
            <div className="col-md-4">
              <label className="form-label">Select Class</label>
              <select className="form-select" value={formData.classId} onChange={handleClassChange} required>
                <option value="">-- Select Class --</option>
                {data.classes.map(c => <option key={c.id} value={c.id}>{c.className}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Select Section</label>
              <select
                className="form-select"
                value={formData.sectionId}
                onChange={e => setFormData({ ...formData, sectionId: e.target.value })}
                disabled={!formData.classId} // Class select na korle eita bondho thakbe
                required
              >
                <option value="">-- Select Section --</option>
                {filterSection.map(s => <option key={s.id} value={s.id}>{s.sectionName}</option>)}
              </select>
            </div>

            {/* Parent Link */}
            <div className="col-md-4">
              <label className="form-label">Assign Parent</label>
              <select className="form-select" value={formData.parentId} onChange={e => setFormData({ ...formData, parentId: e.target.value })} required>
                <option value="">-- Select Parent --</option>
                {data.parents.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>

            <div className="col-12 text-center mt-3">
              <button type="submit" className="btn btn-primary px-5">Add Student & User Account</button>
            </div>
          </div>
        </form>
      </div>
      {/* --- Unified Form End --- */}

      {/* List Table to Verify */}
      <table className="table table-hover border">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Class ID</th>
            <th>Section ID</th>
            <th>Parent ID</th>
          </tr>
        </thead>
        <tbody>
          {data.students.map(st => (
            <tr key={st.id}>
              <td>{st.name}</td>
              <td>{st.classId}</td>
              <td>{st.sectionId}</td>
              <td>{st.parentId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}