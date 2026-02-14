import React from 'react'
import AdminSide from '../Components/AdminSide'
import { Button, Card, Table } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'


export default function Admin() {
    return (
        <>
            <div style={{ display: 'flex' }}>
                <AdminSide />

                <div className='dash-body' style={{ width: '100%', backgroundColor: 'ghostwhite' }}>
                    <Outlet />
                </div>

            </div>






        </>
    )
}
