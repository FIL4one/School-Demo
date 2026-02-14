import React, { useEffect, useState } from 'react'

export default function AdminParents() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [parents, setParents] = useState([]);




  const getParents = async () => {
    try {
      const res = await fetch('http://localhost:5000/parents');
      const data = await res.json();
      setParents(data);
    } catch (error) {
      console.error('Problem fetching data!')
    }
  }

  useEffect(() => {
    getParents();
  }, []);




  const handleAddParent = async (e) => {
    e.preventDefault();
try{
    const userRes = await fetch('http://localhost:5000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        role: 'parent'
      })
    });
    

    const userData = await userRes.json();


    if (userData.id) {
      await fetch('http://localhost:5000/parents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userData.id,
          name: formData.name,
          studentId: ''
        })
      });


      alert('Parent Added Successfully!');
      setFormData({ name: '', email: '', password: '' });
      getParents();
    }
  } catch (error) {
    console.error('Facing problem while saving data');
  }
  }


  const handleDelete =async (id,userId) => {
    if(window.confirm('Are you sure you want to delete this parent?')){
      try {
        await fetch(`http://localhost:5000/parents/${id}`,{method:'DELETE'});
        await fetch(`http://localhost:5000/users/${userId}`,{method:'DELETE'});
        alert('Parent deleted successfully');
        getParents();
      } catch (error) {
        console.error('Error to delete!')
      }
    }
  }

  

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary">Parent Management</h2>
      
      {/* Bootstrap Card for Form */}
      <div className="card shadow-sm mb-5">
        <div className="card-header bg-primary text-white">Add New Parent</div>
        <div className="card-body">
          <form onSubmit={handleAddParent} className="row g-3">
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Parent Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="col-md-4">
              <input type="email" className="form-control" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </div>
            <div className="col-md-4">
              <input type="password" className="form-control" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            </div>
            <div className="col-12 text-center">
              <button type="submit" className="btn btn-success px-5">Save Parent</button>
            </div>
          </form>
        </div>
      </div>

      {/* Parent List Table */}
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white">All Parents</div>
        <div className="card-body p-0">
          <table className="table table-striped table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>User ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {parents.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td><span className="badge bg-secondary">{p.userId}</span></td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(p.id,p.userId)} >Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

  