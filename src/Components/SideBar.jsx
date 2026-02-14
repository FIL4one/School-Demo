import React from 'react';
import { ListGroup, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  
  // Login-er shomoy amra role save korechi, ekhon sheta niye aschi
  // Jodi login na thake, tobe 'guest' dhore nibe
  const role = localStorage.getItem('role') || 'guest'; 

  const handleLogout = () => {
    localStorage.clear(); // Shob data muche fela
    navigate('/login');   // Login page-e pathano
  };

  return (
    <div className="bg-dark text-white p-3" style={{ width: '250px', minHeight: '100vh', position: 'fixed' }}>
      <h3 className="text-center py-3 border-bottom border-secondary">School Panel</h3>
      
      <ListGroup variant="flush" className="mt-4">
        
        {/* --- COMMON MENU (Shobar jonno) --- */}
        <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
          <Link to="/dashboard" className="nav-link text-white p-2 rounded hover-effect">
             🏠 Dashboard
          </Link>
        </ListGroup.Item>

        {/* --- ADMIN MENU (Sudhu role 'admin' hole dekhabe) --- */}
        {role === 'admin' && (
          <>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/admin/students" className="nav-link text-white p-2 rounded">
                 👨‍🎓 Manage Students
              </Link>
            </ListGroup.Item>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/admin/teachers" className="nav-link text-white p-2 rounded">
                 👨‍🏫 Manage Teachers
              </Link>
            </ListGroup.Item>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/admin/classes" className="nav-link text-white p-2 rounded">
                 🏫 Classes & Sections
              </Link>
            </ListGroup.Item>
          </>
        )}

        {/* --- TEACHER MENU (Sudhu role 'teacher' hole dekhabe) --- */}
        {role === 'teacher' && (
          <>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/teacher/my-students" className="nav-link text-white p-2 rounded">
                 📋 My Students
              </Link>
            </ListGroup.Item>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/teacher/attendance" className="nav-link text-white p-2 rounded">
                 ✅ Take Attendance
              </Link>
            </ListGroup.Item>
          </>
        )}

        {/* --- STUDENT/PARENT MENU (Sudhu role 'student' hole dekhabe) --- */}
        {(role === 'student' || role === 'parent') && (
          <>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/profile" className="nav-link text-white p-2 rounded">
                 👤 My Profile
              </Link>
            </ListGroup.Item>
            <ListGroup.Item className="bg-dark border-0 p-0 mb-2">
              <Link to="/results" className="nav-link text-white p-2 rounded">
                 📊 Examination Results
              </Link>
            </ListGroup.Item>
          </>
        )}

      </ListGroup>

      {/* --- LOGOUT BUTTON --- */}
      <div className="mt-auto pt-4 border-top border-secondary" style={{ position: 'absolute', bottom: '20px', width: '210px' }}>
        <Button variant="outline-danger" className="w-100" onClick={handleLogout}>
          🚪 Logout
        </Button>
      </div>
    </div>
  );
}