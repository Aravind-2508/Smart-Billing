
import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useTheme } from '../context/ThemeContext';
import { Bar, Doughnut } from 'react-chartjs-2';
import api from '../utils/api';
import {
    FaUsers,
    FaFileInvoice,
    FaMoneyBillWave,
    FaChartLine
} from 'react-icons/fa';
import StatCard from '../components/StatCard';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const AdminDashboardScreen = () => {
    const { theme } = useTheme();
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalBills: 0,
        totalRevenue: 0,
        pendingAmount: 0
    });
    const [charts, setCharts] = useState({
        monthlyRevenue: [],
        billStatus: { paid: 0, unpaid: 0, overdue: 0 }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, chartsRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/charts')
                ]);

                setStats(statsRes.data);
                setCharts(chartsRes.data);
                setLoading(false);
            } catch (error) {
                console.error("Error loading admin data", error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const barData = {
        labels: charts.monthlyRevenue.map(item => `Month ${item._id}`),
        datasets: [
            {
                label: 'Revenue ($)',
                data: charts.monthlyRevenue.map(item => item.totalRequest),
                backgroundColor: 'rgba(79, 70, 229, 0.7)',
                borderColor: 'rgba(79, 70, 229, 1)',
                borderWidth: 1,
                borderRadius: 6,
                barThickness: 30,
            }
        ]
    };

    const doughnutData = {
        labels: ['Paid', 'Unpaid', 'Overdue'],
        datasets: [
            {
                data: [
                    charts.billStatus?.paid || 0,
                    charts.billStatus?.unpaid || 0,
                    charts.billStatus?.overdue || 0
                ],
                backgroundColor: [
                    '#10b981', // Emerald
                    '#f59e0b', // Amber
                    '#ef4444'  // Red
                ],
                borderWidth: 0,
                hoverOffset: 4
            }
        ]
    };

    const textColor = theme === 'dark' ? '#cbd5e1' : '#64748b';
    const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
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
        },
        maintainAspectRatio: false
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center h-100 p-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    return (
        <div>
            {/* Stats Row */}
            <Row className="g-4 mb-4">
                <Col md={6} xl={3}>
                    <StatCard
                        title="Total Users"
                        value={stats.totalUsers}
                        icon={<FaUsers />}
                        color="var(--info)"
                        subtext="Registered accounts"
                    />
                </Col>
                <Col md={6} xl={3}>
                    <StatCard
                        title="Total Bills"
                        value={stats.totalBills}
                        icon={<FaFileInvoice />}
                        color="var(--primary)"
                        subtext="All time generated"
                    />
                </Col>
                <Col md={6} xl={3}>
                    <StatCard
                        title="Revenue"
                        value={`$${stats.totalRevenue?.toLocaleString()}`}
                        icon={<FaMoneyBillWave />}
                        color="var(--success)"
                        subtext="Total collected"
                    />
                </Col>
                <Col md={6} xl={3}>
                    <StatCard
                        title="Pending"
                        value={`$${stats.pendingAmount?.toLocaleString()}`}
                        icon={<FaChartLine />}
                        color="var(--warning)"
                        subtext="Outstanding dues"
                    />
                </Col>
            </Row>

            {/* Charts Row */}
            <Row className="g-4">
                <Col lg={8}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-transparent border-0 py-3 d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Revenue Analytics</h5>
                        </Card.Header>
                        <Card.Body>
                            <div className="chart-container" style={{ position: 'relative', height: '300px' }}>
                                <Bar data={barData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-transparent border-0 py-3">
                            <h5 className="mb-0 fw-bold">Status Distribution</h5>
                        </Card.Header>
                        <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                            <div style={{ position: 'relative', height: '220px', width: '220px' }}>
                                <Doughnut
                                    data={doughnutData}
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: { legend: { position: 'bottom' } },
                                        cutout: '70%'
                                    }}
                                />
                            </div>
                            <div className="mt-4 text-center text-muted small">
                                Visual breakdown of bill statuses
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default AdminDashboardScreen;
