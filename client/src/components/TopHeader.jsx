
import React from 'react';
import { Navbar, Container, Button, Nav } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FaBars, FaRegBell, FaRegUserCircle, FaSearch } from 'react-icons/fa';

const TopHeader = ({ toggleSidebar, title }) => {
    const { user } = useAuth();
    const { theme } = useTheme();

    return (
        <Navbar expand={false} className="sticky-top py-3 px-4 shadow-sm" style={{ backgroundColor: theme === 'dark' ? 'var(--card-dark)' : 'var(--card-light)', zIndex: 900 }}>
            <Container fluid>
                <div className="d-flex align-items-center">
                    <Button
                        variant="link"
                        onClick={toggleSidebar}
                        className="me-3 p-1 d-lg-none"
                    >
                        <FaBars size={24} />
                    </Button>
                    <h5 className="mb-0 fw-bold">{title}</h5>
                </div>

                <div className="d-flex align-items-center gap-3">
                    {/* Search - Visible on Desktop */}
                    <div className="d-none d-md-flex align-items-center bg-gray-100 rounded-pill px-3 py-2" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f3f4f6' }}>
                        <FaSearch className="text-muted small me-2" />
                        <input
                            type="text"
                            placeholder="Type to search..."
                            className="border-0 bg-transparent small"
                            style={{ outline: 'none', color: 'inherit' }}
                        />
                    </div>

                    {/* Notification Icon */}
                    <div className="position-relative ms-2 cursor-pointer p-2 rounded-circle hover-bg-gray">
                        <FaRegBell size={20} />
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-white" style={{ fontSize: '0.5rem', padding: '0.25rem 0.35rem' }}>
                            2
                        </span>
                    </div>

                    {/* User Profile */}
                    <div className="d-flex align-items-center gap-2">
                        <div className="text-end d-none d-sm-block">
                            <p className="mb-0 small fw-bold text-truncate">{user?.name}</p>
                            <p className="mb-0 small text-muted text-uppercase" style={{ fontSize: '0.65rem' }}>{user?.role}</p>
                        </div>
                        <div className="rounded-circle bg-gray-200 border border-2 border-light shadow-sm overflow-hidden" style={{ width: 40, height: 40 }}>
                            {/* Placeholder Avatar */}
                            <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-primary text-white fw-bold">
                                {user?.name?.charAt(0)}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Navbar>
    );
};

export default TopHeader;
