import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const userStr = localStorage.getItem('coding_gita_user');
    let user = null;

    try {
        user = userStr ? JSON.parse(userStr) : null;
    } catch (e) {
        user = null;
    }

    if (!user || !user.uid) {
        // Not logged in, redirect to login page
        console.warn("RESTRICTED: No valid session. Redirecting to /login.");
        return <Navigate to="/login" replace />;
    }

    // Logged in, render the child routes
    return <Outlet />;
};

export default ProtectedRoute;



