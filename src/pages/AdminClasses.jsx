import React, { useEffect } from 'react'
import { useState } from 'react'
import AdminSections from '../Components/AdminSections';

export default function AdminClasses() {
  const [className, setClassName] = useState('');
  const [classes, setClasses] = useState([]);


  const getClasses = async () => {
    try {
      const res = await fetch('http://localhost:5000/classes');
      const data = await res.json();
      setClasses(data);
    } catch (error) {
      console.error('Error while fetching data')
    }
  }

  useEffect(() => {
    getClasses();
  }, []);


  const handleAddClasses = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          className: className
        })
      });
      setClassName('');
      getClasses();
    } catch (error) {
      console.error('Error adding classes', error);
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await fetch(`http://localhost:5000/classes/${id}`, { method: 'DELETE' });
        alert('Successfully delete class')
        getClasses();
      } catch (error) {
        console.error('Error while delete')
      }
    }

  }




  return (
    <div className='container mt-4'>
      <h2 className='mb-4'>Class Management (Base lebel )</h2>

      <div className='card shadow-sm p-4 mb-5'>
        <form onSubmit={handleAddClasses} className="row g-3 align-items-end">
          <div className="col-md-8">
            <label htmlFor="className" className="form-label">Class Name</label>
            <input
              type="text"
              id="className"
              className="form-control"
              value={className}
              placeholder="e.g. Class 8 or Class 9"
              onChange={(e) => setClassName(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <button type="submit" className="btn btn-primary w-100">
              <i className="bi bi-plus-circle"></i> Add New Class
            </button>
          </div>
        </form>
      </div>




      {/* //Table responsve */}
      <div className='table-responsive'>
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Id</th>
              <th>Class Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.id}>
                <td>{cls.id}</td>
                <td>{cls.className}</td>
                <td><button className="btn btn-danger btn-sm" onClick={() => handleDelete(cls.id)}>Delete</button></td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>



    <AdminSections/>
    </div>
  )
}
