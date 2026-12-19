import React from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'

const Protected = () => {
    const { user } = useSelector(state => state.auth)
    const navigate = useNavigate()

    if (!user) return <Navigate to="/" />

    return <Outlet />
}

export default Protected