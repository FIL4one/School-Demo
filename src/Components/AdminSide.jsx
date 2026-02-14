import { NavLink ,useNavigate } from "react-router-dom"


export default function AdminSide() {
    const navigate = useNavigate();



    return (
        <div className="d-flex flex-column p-3 text-white bg-dark shadow" style={{ width: '250px', minHeight: '100vh' }}>
            <h4 className="text-center py-3">School Admin</h4>
            <hr />
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item">
                    <NavLink to='/admin' end className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Dashboard</NavLink>
                </li>
                <li className="nav-item mt-2">
                    <NavLink to='/admin/students' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Students</NavLink>
                </li>
                <li className="nav-item mt-2">
                    <NavLink to='/admin/classes' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Classes</NavLink>
                </li>
                <li className="nav-item mt-2">
                    <NavLink to='/admin/courses' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Courses</NavLink>
                </li>
                <li className="nav-item mt-2">
                    <NavLink to='/admin/teacher' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Teachers</NavLink>
                </li>
                <li className="nav-item mt-2">
                    <NavLink to='/admin/parents' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Parents</NavLink>
                </li>

            </ul>
            <div className="pt-3 border-top mt-auto">
                <button onClick={() => navigate('/')} className="btn btn-danger w-100">Logout</button>
            </div>
        </div>
    )
}
