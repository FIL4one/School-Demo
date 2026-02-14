import SideBar from '../Components/SideBar';
import { Outlet } from 'react-router-dom';


export default function Teacher() {
    return (
        <>
            <div className='wraper' style={{ display: 'flex' }}>
                <SideBar />
                <div className='teacher-body' style={{ display: 'flex', flexDirection: 'column' }}>
                    <div >
                        <h1>Welcome, Teachers</h1>
                        <span>Your Classes Here.</span>
                    </div>
                    <hr />
                    <Outlet />

                </div>
            </div>
        </>
    )
}
