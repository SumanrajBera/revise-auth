import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet, useNavigate } from 'react-router'

const Public = () => {
    const { user } = useSelector(state => state.auth)

    if (user) return <Navigate to="/home" />

    return <Outlet />
}

export default Public