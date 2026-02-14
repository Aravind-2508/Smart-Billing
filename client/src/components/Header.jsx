
import React from 'react';
import { Navbar, Nav, Container, NavDropdown, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FaMoon, FaSun, FaUserCircle } from 'react-icons/fa';

const Header = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    return (
        <header>
            <Navbar bg={theme === 'dark' ? 'dark' : 'light'} variant={theme} expand="lg" collapseOnSelect className="py-3 shadow-sm" fixed="top">
                <Container>
                    <LinkContainer to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/'}>
                        <Navbar.Brand className="fw-bold font-monospace text-primary">
                            <span style={{ color: 'var(--primary)' }}>Smart</span> Paybill
                        </Navbar.Brand>
                    </LinkContainer>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto align-items-center">
                            <Button
                                variant="link"
                                onClick={toggleTheme}
                                className="me-3 text-secondary p-0"
                                style={{ fontSize: '1.2rem', color: theme === 'dark' ? '#f59e0b' : '#6b7280' }}
                            >
                                {theme === 'dark' ? <FaSun /> : <FaMoon />}
                            </Button>

                            {user ? (
                                <>
                                    {user.role === 'admin' ? (
                                        <>
                                            <LinkContainer to="/admin">
                                                <Nav.Link>Dashboard</Nav.Link>
                                            </LinkContainer>
                                            <LinkContainer to="/admin/bills">
                                                <Nav.Link>Manage Bills</Nav.Link>
                                            </LinkContainer>
                                            <LinkContainer to="/admin/create-bill">
                                                <Nav.Link>Create Bill</Nav.Link>
                                            </LinkContainer>
                                        </>
                                    ) : (
                                        <>
                                            <LinkContainer to="/dashboard">
                                                <Nav.Link>Dashboard</Nav.Link>
                                            </LinkContainer>
                                            <LinkContainer to="/bills">
                                                <Nav.Link>My Bills</Nav.Link>
                                            </LinkContainer>
                                        </>
                                    )}

                                    <NavDropdown title={<><FaUserCircle className="me-1" /> {user.name}</>} id="username">
                                        <LinkContainer to="/profile">
                                            <NavDropdown.Item>Profile</NavDropdown.Item>
                                        </LinkContainer>
                                        <NavDropdown.Divider />
                                        <NavDropdown.Item onClick={logout}>
                                            Logout
                                        </NavDropdown.Item>
                                    </NavDropdown>
                                </>
                            ) : (
                                <>
                                    <LinkContainer to="/login">
                                        <Nav.Link><i className="fas fa-user"></i> Sign In</Nav.Link>
                                    </LinkContainer>
                                    <LinkContainer to="/register">
                                        <Nav.Link><i className="fas fa-user-plus"></i> Register</Nav.Link>
                                    </LinkContainer>
                                </>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <div style={{ height: '80px' }}></div> {/* Spacer for fixed navbar */}
        </header>
    );
};

export default Header;
