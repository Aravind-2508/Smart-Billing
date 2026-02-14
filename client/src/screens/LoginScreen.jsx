
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Card, Row, Col, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { toast } from 'react-toastify';
import { FaFingerprint, FaLock, FaUserPlus } from 'react-icons/fa';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, user, loading } = useAuth();
    const navigate = useNavigate();
    const { theme } = useTheme();

    useEffect(() => {
        if (user) {
            navigate(user.role === 'admin' ? '/admin' : '/dashboard');
        }
    }, [user, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
        } catch (error) {
            toast.error('Invalid Credentials', {
                position: "top-center",
                autoClose: 3000
            });
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100" style={{ background: theme === 'dark' ? 'var(--dark-bg)' : 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)' }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={6} lg={5} xl={4}>
                        <div className="text-center mb-4">
                            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center shadow-lg" style={{ width: 64, height: 64 }}>
                                <FaFingerprint size={32} />
                            </div>
                            <h3 className="fw-bold mt-3">Smart Paybill</h3>
                            <p className="text-secondary small">Secure Billing & Payments</p>
                        </div>

                        <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                            <Card.Body className="p-5">
                                <h4 className="fw-bold mb-4 text-center">Welcome Back</h4>
                                <Form onSubmit={submitHandler}>
                                    <Form.Group className="mb-3" controlId="email">
                                        <Form.Label className="small fw-bold text-secondary">Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="name@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="bg-light border-0 py-2.5"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4" controlId="password">
                                        <div className="d-flex justify-content-between">
                                            <Form.Label className="small fw-bold text-secondary">Password</Form.Label>
                                        </div>
                                        <div className="position-relative">
                                            <Form.Control
                                                type="password"
                                                placeholder="••••••••"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                                className="bg-light border-0 py-2.5 ps-5"
                                            />
                                            <FaLock className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
                                        </div>
                                    </Form.Group>

                                    <Button
                                        variant="primary"
                                        type="submit"
                                        disabled={loading}
                                        className="w-100 py-2.5 fw-bold rounded-3 shadow-sm btn-hover-lift"
                                    >
                                        {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Sign In to Dashboard'}
                                    </Button>
                                </Form>
                            </Card.Body>
                            <Card.Footer className="bg-light border-0 text-center py-3">
                                <small className="text-muted">
                                    Don't have an account? <Link to="/register" className="fw-bold text-primary text-decoration-none">Create Account</Link>
                                </small>
                            </Card.Footer>
                        </Card>

                        <div className="text-center mt-4">
                            <small className="text-muted opacity-75">&copy; 2026 Smart Billing Systems</small>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default LoginScreen;
