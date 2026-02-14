import { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    fetch('http://localhost:5000/users')
      .then((res) => res.json())
      .then((users) => {
        const user = users.find((u) => u.email === email && u.password === password);

        if (user) {
          // --- EI JAYGATAI GURUTTOPURNO ---
          // Browser-ke bole dicchi k login koreche
          localStorage.setItem('role', user.role); 
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('userEmail', user.email);

          // Role onujayi navigate kora
          if (user.role === 'admin') {
            navigate('/admin/students');
          } else if (user.role === 'teacher') {
            navigate('/teacher');
          } else if (user.role === 'student') {
            navigate('/student');
          } else if (user.role === 'parent') {
            navigate('/parent');
          }
        } else {
          alert("Invalid Email or Password!");
        }
      });
  };

  return (
    <div className='login-body' style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'ghostwhite' }}>
      <div className='login-card shadow border-0' style={{ borderRadius: '10px', width: '450px', padding: '40px', backgroundColor: "white" }}>
        <div className="text-center mb-4" style={{ fontSize: '35px' }}><strong>Login</strong></div>
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label><strong>Email address</strong></Form.Label>
            <Form.Control type="email" placeholder="Enter email" required onChange={(e) => setEmail(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label><strong>Password</strong></Form.Label>
            <Form.Control type="password" placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
          </Form.Group>
          <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">Login</button>
        </Form>
      </div>
    </div>
  )
}