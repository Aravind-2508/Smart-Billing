
import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../utils/api';
import {
    FaFileInvoiceDollar,
    FaCheckCircle,
    FaClock,
    FaExclamationCircle
} from 'react-icons/fa';
import StatCard from '../components/StatCard';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const DashboardScreen = () => {
    const { user } = useAuth();
    const { theme } = useTheme();
    const [bills, setBills] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        paid: 0,
        unpaid: 0,
        overdue: 0
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const { data } = await api.get('/bills');
                setBills(data);

                const paid = data.filter(b => b.status === 'paid').length;
                const unpaid = data.filter(b => b.status === 'unpaid').length;
                const overdue = data.filter(b => b.status === 'overdue').length;

                setStats({
                    total: data.length,
                    paid,
                    unpaid,
                    overdue
                });
            } catch (error) {
                console.error("Error fetching data", error);
            }
        };
        fetchDashboardData();
    }, []);

    const chartData = {
        labels: ['Paid', 'Unpaid', 'Overdue'],
        datasets: [
            {
                label: 'Bills Count',
                data: [stats.paid, stats.unpaid, stats.overdue],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(239, 68, 68, 0.7)',
                ],
                borderColor: [
                    'rgba(16, 185, 129, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(239, 68, 68, 1)',
                ],
                borderWidth: 1,
                borderRadius: 8,
            },
        ],
    };

    const textColor = theme === 'dark' ? '#cbd5e1' : '#64748b';
    const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: { display: false },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { color: textColor },
                grid: {
                    color: gridColor,
                    borderDash: [5, 5]
                }
            },
            x: {
                ticks: { color: textColor },
                grid: { display: false }
            }
        }
    };

    return (
        <div>
            {/* Stats Row */}
            <Row className="g-4 mb-4">
                <Col md={6} xl={3}>
                    <StatCard
                        title="Total Bills"
                        value={stats.total}
                        icon={<FaFileInvoiceDollar />}
                        color="var(--primary)"
                        subtext="All time bills"
                    />
                </Col>
                <Col md={6} xl={3}>
                    <StatCard
                        title="Paid Bills"
                        value={stats.paid}
                        icon={<FaCheckCircle />}
                        color="var(--success)"
                        subtext="Successfully cleared"
                    />
                </Col>
                <Col md={6} xl={3}>
                    <StatCard
                        title="Pending"
                        value={stats.unpaid}
                        icon={<FaClock />}
                        color="var(--warning)"
                        subtext="Awaiting payment"
                    />
                </Col>
                <Col md={6} xl={3}>
                    <StatCard
                        title="Overdue"
                        value={stats.overdue}
                        icon={<FaExclamationCircle />}
                        color="var(--danger)"
                        subtext="Action required"
                    />
                </Col>
            </Row>

            {/* Content Row */}
            <Row className="g-4">
                {/* Recent Bills List */}
                <Col lg={8}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-transparent border-0 py-3 d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Recent Bills</h5>
                        </Card.Header>
                        <Card.Body className="p-0">
                            {bills.length === 0 ? (
                                <div className="text-center p-5 text-muted">No bills found</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table h-100 align-middle">
                                        <thead className="bg-light text-secondary small text-uppercase">
                                            <tr>
                                                <th className="ps-4 border-0">Bill Type</th>
                                                <th className="border-0">Date</th>
                                                <th className="border-0">Amount</th>
                                                <th className="border-0">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bills.slice(0, 5).map(bill => (
                                                <tr key={bill._id}>
                                                    <td className="ps-4 fw-medium">{bill.billType}</td>
                                                    <td className="text-secondary">{new Date(bill.dueDate).toLocaleDateString()}</td>
                                                    <td className="fw-bold">${bill.amount}</td>
                                                    <td>
                                                        <span
                                                            className={`badge bg-soft-${bill.status === 'paid' ? 'success' : bill.status === 'overdue' ? 'danger' : 'warning'}`}
                                                            style={{
                                                                backgroundColor: bill.status === 'paid' ? 'rgba(16, 185, 129, 0.1)' : bill.status === 'overdue' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                                                color: bill.status === 'paid' ? '#10b981' : bill.status === 'overdue' ? '#ef4444' : '#f59e0b'
                                                            }}
                                                        >
                                                            {bill.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                {/* Chart Section */}
                <Col lg={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-transparent border-0 py-3">
                            <h5 className="mb-0 fw-bold">Bill Status</h5>
                        </Card.Header>
                        <Card.Body>
                            <div className="chart-container" style={{ position: 'relative', height: '250px' }}>
                                <Bar data={chartData} options={chartOptions} />
                            </div>
                            <div className="mt-4 text-center">
                                <p className="text-muted small">Overview of your bill payment status distribution.</p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardScreen;
