
import React, { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Card, Badge, Spinner } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../utils/api';
import {
    FaUserCircle,
    FaCalendarAlt,
    FaEnvelope,
    FaShieldAlt,
    FaWallet,
    FaClock,
    FaExchangeAlt
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const ProfileScreen = () => {
    const { user, updateProfile } = useAuth();
    const { theme } = useTheme();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // Stats State
    const [stats, setStats] = useState({
        totalPaid: 0,
        pending: 0,
        transactions: 0
    });

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
            fetchUserStats();
        }
    }, [user]);

    const fetchUserStats = async () => {
        try {
            const { data } = await api.get('/bills');
            const paid = data.filter(b => b.status === 'paid').reduce((acc, curr) => acc + curr.amount, 0);
            const pending = data.filter(b => b.status === 'unpaid').reduce((acc, curr) => acc + curr.amount, 0);
            const transactions = data.filter(b => b.status === 'paid').length;

            setStats({
                totalPaid: paid,
                pending,
                transactions
            });
        } catch (error) {
            console.error("Failed to load stats", error);
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        try {
            setLoading(true);
            await updateProfile({ name, password });
            setPassword('');
            setConfirmPassword('');
            toast.success('Profile Updated Successfully');
            setLoading(false);
        } catch (error) {
            setLoading(false);
            toast.error('Failed to update profile');
        }
    };

    const MiniStat = ({ title, value, icon, color }) => (
        <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center p-3">
                <div
                    className={`rounded-3 d-flex align-items-center justify-content-center me-3`}
                    style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: `${color}15`,
                        color: color
                    }}
                >
                    {React.cloneElement(icon, { size: 20 })}
                </div>
                <div>
                    <h6 className="text-muted small text-uppercase mb-1 fw-bold" style={{ fontSize: '0.7rem' }}>{title}</h6>
                    <h5 className="mb-0 fw-bold">{value}</h5>
                </div>
            </Card.Body>
        </Card>
    );

    return (
        <div>
            <Row className="g-4">
                {/* Left Column: User Info Card */}
                <Col lg={4}>
                    <Card className="border-0 shadow-sm h-100 text-center">
                        <Card.Body className="p-5 d-flex flex-column align-items-center">
                            <div className="position-relative mb-4">
                                <div
                                    className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center shadow-lg"
                                    style={{
                                        width: '120px',
                                        height: '120px',
                                        fontSize: '3rem',
                                        fontWeight: 'bold',
                                        border: '4px solid white'
                                    }}
                                >
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="position-absolute bottom-0 end-0 bg-success p-2 rounded-circle border border-white"></div>
                            </div>

                            <h4 className="fw-bold mb-1">{user?.name}</h4>
                            <p className="text-muted mb-3">{user?.email}</p>

                            <Badge bg="light" className="border px-3 py-2 rounded-pill mb-4 text-uppercase">
                                {user?.role === 'admin' ? (
                                    <><FaShieldAlt className="me-2 text-primary" /> Administrator</>
                                ) : (
                                    <><FaUserCircle className="me-2 text-secondary" /> Standard User</>
                                )}
                            </Badge>

                            <div className="w-100 border-top pt-4">
                                <div className="d-flex align-items-center justify-content-center text-muted">
                                    <FaCalendarAlt className="me-2" />
                                    <small>Member since {new Date(user?.createdAt).toLocaleDateString()}</small>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Right Column: Stats & Edit Form */}
                <Col lg={8}>
                    {/* Mini Stats Row */}
                    <Row className="g-4 mb-4">
                        <Col md={4}>
                            <MiniStat
                                title="Total Paid"
                                value={`$${stats.totalPaid.toFixed(2)}`}
                                icon={<FaWallet />}
                                color="#10b981"
                            />
                        </Col>
                        <Col md={4}>
                            <MiniStat
                                title="Pending Dues"
                                value={`$${stats.pending.toFixed(2)}`}
                                icon={<FaClock />}
                                color="#f59e0b"
                            />
                        </Col>
                        <Col md={4}>
                            <MiniStat
                                title="Transactions"
                                value={stats.transactions}
                                icon={<FaExchangeAlt />}
                                color="#6366f1"
                            />
                        </Col>
                    </Row>

                    {/* Edit Form */}
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-transparent border-0 py-3">
                            <h5 className="mb-0 fw-bold">Account Settings</h5>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <Form onSubmit={submitHandler}>
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="small fw-bold text-muted">Full Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="small fw-bold text-muted">Email Address</Form.Label>
                                            <Form.Control
                                                type="email"
                                                value={email}
                                                disabled
                                                className="bg-light"
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <hr className="my-4 opacity-10" />

                                <h6 className="mb-3 text-muted text-uppercase small fw-bold">Change Password</h6>
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="small fw-bold text-muted">New Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                placeholder="••••••••"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="small fw-bold text-muted">Confirm Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                placeholder="••••••••"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <div className="d-flex justify-content-end mt-3">
                                    <Button variant="primary" type="submit" disabled={loading} className="px-4">
                                        {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Save Changes'}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ProfileScreen;
