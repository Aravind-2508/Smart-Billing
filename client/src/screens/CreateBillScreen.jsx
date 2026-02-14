
import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaUserPlus, FaFileInvoice } from 'react-icons/fa';

const CreateBillScreen = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [userId, setUserId] = useState('');
    const [users, setUsers] = useState([]);
    const [billType, setBillType] = useState('Electricity');
    const [amount, setAmount] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await api.get('/users');
                setUsers(data);
                if (data.length > 0) {
                    setUserId(data[0]._id);
                }
            } catch (error) {
                toast.error('Failed to load users');
            }
        };
        fetchUsers();
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await api.post('/bills', {
                user: userId,
                billType,
                amount: parseFloat(amount),
                dueDate
            });
            toast.success('Bill Created Successfully');
            setLoading(false);
            navigate('/admin');
        } catch (error) {
            setLoading(false);
            toast.error(error.response?.data?.message || 'Error Creating Bill');
        }
    };

    return (
        <div className="d-flex justify-content-center">
            <Col md={8} lg={6}>
                <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                    <Card.Header className="bg-primary text-white p-4 text-center border-0">
                        <div className="mx-auto bg-white bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: 60, height: 60 }}>
                            <FaFileInvoice size={28} />
                        </div>
                        <h4 className="fw-bold mb-0">Create New Invoice</h4>
                        <p className="mb-0 opacity-75 small">Generate a bill for a user</p>
                    </Card.Header>
                    <Card.Body className="p-5">
                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-4">
                                <Form.Label className="small fw-bold text-muted text-uppercase">Assign To User</Form.Label>
                                <div className="input-group shadow-sm rounded-3 overflow-hidden">
                                    <span className="input-group-text bg-white border-0 ps-3"><FaUserPlus className="text-primary" /></span>
                                    <Form.Select
                                        value={userId}
                                        onChange={(e) => setUserId(e.target.value)}
                                        required
                                        className="border-0 bg-light py-2.5"
                                        style={{ boxShadow: 'none' }}
                                    >
                                        <option value="">Select User</option>
                                        {users.map(u => (
                                            <option key={u._id} value={u._id}>
                                                {u.name} ({u.email})
                                            </option>
                                        ))}
                                    </Form.Select>
                                </div>
                            </Form.Group>

                            <Row className="g-3 mb-4">
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="small fw-bold text-muted text-uppercase">Bill Type</Form.Label>
                                        <Form.Select
                                            value={billType}
                                            onChange={(e) => setBillType(e.target.value)}
                                            className="border-0 bg-light py-2.5 shadow-sm rounded-3"
                                        >
                                            <option value="Electricity">Electricity</option>
                                            <option value="Water">Water</option>
                                            <option value="Internet">Internet</option>
                                            <option value="Gas">Gas</option>
                                            <option value="Mobile">Mobile</option>
                                            <option value="Other">Other</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="small fw-bold text-muted text-uppercase">Amount ($)</Form.Label>
                                        <Form.Control
                                            type="number"
                                            placeholder="0.00"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            required
                                            min="0.01"
                                            step="any"
                                            className="border-0 bg-light py-2.5 shadow-sm rounded-3"
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-5">
                                <Form.Label className="small fw-bold text-muted text-uppercase">Due Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                    required
                                    className="border-0 bg-light py-2.5 shadow-sm rounded-3"
                                />
                            </Form.Group>

                            <div className="d-grid">
                                <Button variant="primary" size="lg" type="submit" disabled={loading} className="rounded-3 shadow-md fw-bold py-3">
                                    {loading ? 'Processing...' : 'Generate Invoice'}
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Col>
        </div>
    );
};

export default CreateBillScreen;
