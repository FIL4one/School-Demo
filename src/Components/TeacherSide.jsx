import { NavLink, useNavigate } from "react-router-dom"

export default function TeacherSide() {

    const navigate = useNavigate();


    return (
        <div className="d-flex flex-column p-3 text-white bg-dark shadow" style={{ width: '250px', minHeight: '100vh' }}>
            <h4 className="text-center py-3">School Teachers</h4>
            <hr />
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item">
                    <NavLink to='/teacher' end className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Classes</NavLink>
                </li>

                <li className="nav-item mt-2">
                    <NavLink to='/teacher/grades' className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-white'}`}>Add Grades</NavLink>
                </li>
            </ul>
            <div className="pt-3 border-top mt-auto">
                <button onClick={() => navigate('/')} className="btn btn-danger w-100">Logout</button>
            </div>
        </div>
    )
}
