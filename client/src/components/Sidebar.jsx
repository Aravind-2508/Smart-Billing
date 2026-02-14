
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
    FaHome,
    FaFileInvoiceDollar,
    FaUser,
    FaSignOutAlt,
    FaUserShield,
    FaRegMoon,
    FaRegSun
} from 'react-icons/fa';
import { Button } from 'react-bootstrap';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const activeStyle = {
        backgroundColor: 'var(--primary)',
        color: '#fff',
        boxShadow: '0 4px 6px -1px rgba(79, 70, 229, 0.2)'
    };

    return (
        <div className={`sidebar d-flex flex-column ${isOpen ? 'open' : ''}`}>
            {/* Logo Area */}
            <div className="d-flex align-items-center mb-5 px-2">
                <div className="bg-primary rounded-circle p-2 me-2 d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                    <FaFileInvoiceDollar className="text-white fs-5" />
                </div>
                <div>
                    <h5 className="mb-0 fw-bold" style={{ letterSpacing: '-0.5px' }}>Smart <span className="text-primary">Paybill</span></h5>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-grow-1">
                <p className="text-uppercase text-muted fw-bold mb-3 px-2" style={{ fontSize: '0.75rem' }}>Menu</p>

                {user?.role === 'admin' ? (
                    <>
                        <NavLink
                            to="/admin"
                            end
                            className={({ isActive }) => `sidebar-link text-decoration-none ${isActive ? 'active-link' : ''}`}
                            style={({ isActive }) => isActive ? activeStyle : {}}
                        >
                            <FaHome /> Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/bills"
                            className={({ isActive }) => `sidebar-link text-decoration-none ${isActive ? 'active-link' : ''}`}
                            style={({ isActive }) => isActive ? activeStyle : {}}
                        >
                            <FaFileInvoiceDollar /> Manage Bills
                        </NavLink>

                        <NavLink
                            to="/admin/create-bill"
                            className={({ isActive }) => `sidebar-link text-decoration-none ${isActive ? 'active-link' : ''}`}
                            style={({ isActive }) => isActive ? activeStyle : {}}
                        >
                            <FaUserShield /> Create Bill
                        </NavLink>
                    </>
                ) : (
                    <>
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => `sidebar-link text-decoration-none ${isActive ? 'active-link' : ''}`}
                            style={({ isActive }) => isActive ? activeStyle : {}}
                        >
                            <FaHome /> Dashboard
                        </NavLink>

                        <NavLink
                            to="/bills"
                            className={({ isActive }) => `sidebar-link text-decoration-none ${isActive ? 'active-link' : ''}`}
                            style={({ isActive }) => isActive ? activeStyle : {}}
                        >
                            <FaFileInvoiceDollar /> My Bills
                        </NavLink>
                    </>
                )}

                <NavLink
                    to="/profile"
                    className={({ isActive }) => `sidebar-link text-decoration-none ${isActive ? 'active-link' : ''}`}
                    style={({ isActive }) => isActive ? activeStyle : {}}
                >
                    <FaUser /> Profile
                </NavLink>

                <div className="mt-4 px-2">
                    <p className="text-uppercase text-muted fw-bold mb-3" style={{ fontSize: '0.75rem' }}>Settings</p>
                    <div
                        className="sidebar-link cursor-pointer"
                        onClick={toggleTheme}
                        style={{ cursor: 'pointer' }}
                    >
                        {theme === 'light' ? <FaRegMoon /> : <FaRegSun />}
                        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                    </div>
                </div>
            </nav>

            {/* Logout Button */}
            <div className="mt-auto">
                <div className="p-3 rounded-3 bg-opacity-10" style={{ backgroundColor: 'rgba(79, 70, 229, 0.05)' }}>
                    <div className="d-flex align-items-center mb-3">
                        <div className="rounded-circle bg-gray-200 me-2 d-flex align-items-center justify-content-center text-uppercase fw-bold text-white bg-primary" style={{ width: 32, height: 32 }}>
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="mb-0 fw-bold text-truncate" style={{ fontSize: '0.9rem' }}>{user?.name}</p>
                            <p className="mb-0 text-muted text-truncate" style={{ fontSize: '0.75rem' }}>{user?.email}</p>
                        </div>
                    </div>
                    <Button
                        variant="outline-danger"
                        size="sm"
                        className="w-100 border-0 d-flex align-items-center justify-content-center"
                        style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}
                        onClick={handleLogout}
                    >
                        <FaSignOutAlt className="me-2" /> Sign Out
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
