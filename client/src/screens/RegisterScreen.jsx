
import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Container, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { useTheme } from '../context/ThemeContext';
import { FaUserPlus, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

const RegisterScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { theme } = useTheme();

    const { register, user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        await register(name, email, password);
    };

    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100" style={{ background: theme === 'dark' ? 'var(--dark-bg)' : 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)' }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={6} lg={5} xl={4}>
                        <div className="text-center mb-4">
                            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center shadow-lg" style={{ width: 64, height: 64 }}>
                                <FaUserPlus size={28} />
                            </div>
                            <h3 className="fw-bold mt-3">Join Smart Paybill</h3>
                            <p className="text-secondary small">Start managing your bills smarter</p>
                        </div>

                        <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                            <Card.Body className="p-5">
                                <Form onSubmit={submitHandler}>
                                    <Form.Group className="mb-3" controlId="name">
                                        <Form.Label className="small fw-bold text-secondary">Full Name</Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type="text"
                                                placeholder="John Doe"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                                className="bg-light border-0 py-2.5 ps-5"
                                            />
                                            <FaUser className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
                                        </div>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="email">
                                        <Form.Label className="small fw-bold text-secondary">Email Address</Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type="email"
                                                placeholder="name@example.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                                className="bg-light border-0 py-2.5 ps-5"
                                            />
                                            <FaEnvelope className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
                                        </div>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="password">
                                        <Form.Label className="small fw-bold text-secondary">Password</Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type="password"
                                                placeholder="••••••••"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                                minLength={6}
                                                className="bg-light border-0 py-2.5 ps-5"
                                            />
                                            <FaLock className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
                                        </div>
                                    </Form.Group>

                                    <Form.Group className="mb-4" controlId="confirmPassword">
                                        <Form.Label className="small fw-bold text-secondary">Confirm Password</Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type="password"
                                                placeholder="••••••••"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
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
                                        {loading ? 'Creating Account...' : 'Create Account'}
                                    </Button>
                                </Form>
                            </Card.Body>
                            <Card.Footer className="bg-light border-0 text-center py-3">
                                <small className="text-muted">
                                    Already have an account? <Link to="/login" className="fw-bold text-primary text-decoration-none">Sign In</Link>
                                </small>
                            </Card.Footer>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default RegisterScreen;
