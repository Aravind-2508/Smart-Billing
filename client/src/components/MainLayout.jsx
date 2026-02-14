
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';

const MainLayout = ({ children, title = "Dashboard" }) => {
    const { user } = useAuth();
    const { theme } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className={`d-flex flex-column h-100 ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`} style={{ minHeight: '100vh' }}>
            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? 'open' : ''} bg-white shadow-lg`}>
                <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
            </div>

            {/* Main Content Area */}
            <div className={`main-wrapper d-flex flex-column flex-grow-1 ${sidebarOpen ? 'sidebar-open' : ''}`}>
                <TopHeader title={title} toggleSidebar={toggleSidebar} />
                <div className="container-fluid p-4 overflow-auto flex-grow-1">
                    {children}
                </div>
            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 bg-black bg-opacity-50 d-lg-none"
                    style={{ zIndex: 999 }}
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
};

export default MainLayout;
