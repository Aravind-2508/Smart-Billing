
import React, { useEffect, useState } from 'react';
import { Form, Button, Row, Col, InputGroup, Spinner, Modal } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FaSearch, FaDownload, FaTrash, FaEdit, FaCreditCard } from 'react-icons/fa';
import api from '../utils/api';
import { toast } from 'react-toastify';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const BillListScreen = () => {
    const { user } = useAuth();
    const { theme } = useTheme();
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [sort, setSort] = useState('');
    const [showEdit, setShowEdit] = useState(false);
    const [editBillData, setEditBillData] = useState(null);

    useEffect(() => {
        fetchBills();
    }, [search, statusFilter, sort]);

    const fetchBills = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/bills?keyword=${search}&status=${statusFilter}&sort=${sort}`);
            setBills(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load bills');
            setLoading(false);
        }
    };

    const handlePay = async (id) => {
        try {
            await api.put(`/bills/${id}/pay`);
            toast.success('Payment Successful');
            fetchBills();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Payment Failed');
        }
    };

    const deleteBill = async (id) => {
        if (window.confirm('Are you sure you want to delete this bill?')) {
            try {
                await api.delete(`/bills/${id}`);
                toast.success('Bill Removed');
                fetchBills();
            } catch (error) {
                toast.error('Failed to delete bill');
            }
        }
    };

    const handleEditClick = (bill) => {
        setEditBillData(bill);
        setShowEdit(true);
    };

    const handleEditSubmit = async () => {
        try {
            await api.put(`/bills/${editBillData._id}`, {
                amount: editBillData.amount,
                status: editBillData.status,
                dueDate: editBillData.dueDate,
                billType: editBillData.billType
            });
            toast.success('Bill Updated');
            setShowEdit(false);
            fetchBills();
        } catch (error) {
            toast.error('Failed to update bill');
        }
    };

    const downloadPDF = (bill) => {
        try {
            const doc = new jsPDF();

            // --- Plugin Check ---
            try {
                if (typeof doc.autoTable !== 'function') {
                    // Fallback or just proceed and waiting for try-catch in autoTable calls
                }
            } catch (e) { }

            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;

            // --- Watermark (if paid) ---
            if (bill.status === 'paid') {
                try {
                    doc.setTextColor(230, 230, 230); // Very light grey
                    doc.setFontSize(100);
                    doc.setFont('helvetica', 'bold');
                    doc.text('PAID', pageWidth / 2, pageHeight / 2, {
                        align: 'center',
                        angle: 45,
                        renderingMode: 'fill'
                    });
                    doc.setTextColor(0, 0, 0); // Reset
                } catch (e) {
                    console.warn("Watermark failed", e);
                }
            }

            // --- Title ---
            doc.setFontSize(36);
            doc.setTextColor(50, 50, 50);
            doc.setFont('helvetica', 'bold');
            doc.text("Invoice", pageWidth - margin, 30, { align: 'right' });

            const topSectionY = 50;

            // --- Metadata Table (Top Right) ---
            const invoiceId = (bill._id || "DATE").substring(0, 6).toUpperCase();

            // Explicit positioning
            const metaTableWidth = 80;
            const metaTableX = pageWidth - margin - metaTableWidth;

            try {
                if (doc.autoTable) {
                    doc.autoTable({
                        startY: topSectionY,
                        margin: { left: metaTableX },
                        tableWidth: metaTableWidth,
                        theme: 'grid',
                        headStyles: {
                            fillColor: [255, 255, 255],
                            textColor: [50, 50, 50],
                            lineColor: [200, 200, 200],
                            lineWidth: 0.1
                        },
                        bodyStyles: {
                            textColor: [50, 50, 50],
                            lineColor: [200, 200, 200]
                        },
                        styles: {
                            fontSize: 9,
                            cellPadding: 3,
                            overflow: 'hidden'
                        },
                        columnStyles: {
                            0: { fontStyle: 'bold', cellWidth: 35, fillColor: [250, 250, 250] },
                            1: { halign: 'right' }
                        },
                        body: [
                            ['Invoice Number', `#${invoiceId}`],
                            ['Invoice Date', new Date().toLocaleDateString()],
                            ['Due Date', new Date(bill.dueDate).toLocaleDateString()],
                            ['Total Due', `$${bill.amount.toFixed(2)}`]
                        ],
                    });
                } else {
                    throw new Error("plugin missing");
                }
            } catch (pluginError) {
                console.error("AutoTable Error (Header):", pluginError);
                // Fallback Text
                doc.setFontSize(10);
                doc.setTextColor(50, 50, 50);
                const textX = pageWidth - margin;
                doc.text(`Invoice Number: #${invoiceId}`, textX, topSectionY + 5, { align: 'right' });
                doc.text(`Date: ${new Date().toLocaleDateString()}`, textX, topSectionY + 10, { align: 'right' });
                doc.text(`Due Date: ${new Date(bill.dueDate).toLocaleDateString()}`, textX, topSectionY + 15, { align: 'right' });
                doc.text(`Total Due: $${bill.amount.toFixed(2)}`, textX, topSectionY + 20, { align: 'right' });
            }

            // --- From Section (Top Left) ---
            let currentY = topSectionY;
            doc.setFontSize(10);
            doc.setTextColor(50, 50, 50);
            doc.setFont('helvetica', 'bold');
            doc.text("From:", margin, currentY);

            currentY += 6;
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(79, 70, 229); // Primary Color for Name
            doc.text("Smart Paybill Cloud", margin, currentY);

            currentY += 5;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(80, 80, 80);
            doc.text("123 Tech Park", margin, currentY);
            currentY += 5;
            doc.text("Silicon Valley, CA, 94000", margin, currentY);
            currentY += 5;
            doc.text("admin@smartpaybill.com", margin, currentY);

            // --- To Section (Left, below From) ---
            currentY += 15; // Gap
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(50, 50, 50);
            doc.text("To:", margin, currentY);

            currentY += 6;
            // Safer User Data
            let userName = "Client";
            let userEmail = "client@example.com";
            if (bill.user) {
                if (typeof bill.user === 'object') {
                    userName = bill.user.name || "Client";
                    userEmail = bill.user.email || "email@example.com";
                }
            } else if (user) {
                userName = user.name || "Client";
                userEmail = user.email || "email@example.com";
            }

            doc.setFont('helvetica', 'normal');
            doc.setTextColor(80, 80, 80);
            doc.text(userName, margin, currentY);
            currentY += 5;
            doc.text("123 Client Street", margin, currentY); // Placeholder Address
            currentY += 5;
            doc.text(userEmail, margin, currentY);

            // --- Items Table ---
            const itemsStartY = (doc.lastAutoTable && doc.lastAutoTable.finalY > currentY) ? doc.lastAutoTable.finalY + 20 : currentY + 20;

            try {
                if (doc.autoTable) {
                    doc.autoTable({
                        startY: itemsStartY,
                        theme: 'grid',
                        headStyles: {
                            fillColor: [240, 240, 240], // Light grey header
                            textColor: [50, 50, 50],
                            fontStyle: 'bold',
                            lineWidth: 0.1,
                            lineColor: [200, 200, 200]
                        },
                        bodyStyles: {
                            textColor: [50, 50, 50],
                            lineColor: [200, 200, 200]
                        },
                        styles: {
                            fontSize: 10,
                            cellPadding: 5
                        },
                        head: [['Hrs/Qty', 'Service', 'Rate/Price', 'Adjust', 'Sub Total']],
                        body: [
                            ['1.00', { content: `${bill.billType} Charges\nStandard service fee`, styles: { fontStyle: 'bold' } }, `$${bill.amount.toFixed(2)}`, '0.00%', `$${bill.amount.toFixed(2)}`]
                        ],
                        columnStyles: {
                            1: { cellWidth: 80 } // Wider service column
                        }
                    });
                }
            } catch (e) {
                console.error("AutoTable Error (Main):", e);
            }

            // --- Totals Section (Bottom Right) ---
            let finalY = 160;
            if (doc.lastAutoTable && doc.lastAutoTable.finalY) {
                finalY = doc.lastAutoTable.finalY + 10;
            }

            try {
                if (doc.autoTable) {
                    doc.autoTable({
                        startY: finalY,
                        margin: { left: pageWidth - 85 },
                        theme: 'grid',
                        styles: {
                            fontSize: 10,
                            cellPadding: 3,
                            textColor: [50, 50, 50],
                            lineColor: [200, 200, 200],
                            lineWidth: 0.1
                        },
                        columnStyles: {
                            0: { halign: 'right', fontStyle: 'bold', cellWidth: 40, fillColor: [255, 255, 255] },
                            1: { halign: 'right', cellWidth: 25 }
                        },
                        body: [
                            ['Sub Total', `$${bill.amount.toFixed(2)}`],
                            ['Tax (0%)', '$0.00'],
                            [{ content: 'Total', styles: { fontStyle: 'bold' } }, { content: `$${bill.amount.toFixed(2)}`, styles: { fontStyle: 'bold' } }]
                        ]
                    });
                }
            } catch (e) {
                console.error("AutoTable Error (Totals):", e);
            }

            // --- Footer ---
            // Optional: Add simple payment info text at bottom if needed, or leave clean.
            doc.save(`invoice_${bill._id}.pdf`);
            toast.success("Receipt Downloaded");
        } catch (error) {
            console.error("PDF Error:", error);
            toast.error(`PDF Failed: ${error.message || 'Unknown error'}`);
        }
    };

    return (
        <div>
            {/* Filters Section */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-3">
                    <Row className="g-3 align-items-center">
                        <Col md={4}>
                            <InputGroup>
                                <span className="input-group-text bg-white border-end-0"><FaSearch className="text-muted" /></span>
                                <Form.Control
                                    type="text"
                                    placeholder="Search bills..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="border-start-0 ps-0"
                                />
                            </InputGroup>
                        </Col>
                        <Col md={3}>
                            <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                                <option value="">All Statuses</option>
                                <option value="paid">Paid</option>
                                <option value="unpaid">Unpaid</option>
                                <option value="overdue">Overdue</option>
                            </Form.Select>
                        </Col>
                        <Col md={3}>
                            <Form.Select value={sort} onChange={(e) => setSort(e.target.value)}>
                                <option value="">Sort By</option>
                                <option value="amount">Amount: Low to High</option>
                                <option value="-amount">Amount: High to Low</option>
                                <option value="dueDate">Date: Earliest First</option>
                            </Form.Select>
                        </Col>
                        <Col md={2} className="text-end">
                            <span className="text-muted small fw-bold">{bills.length} Records</span>
                        </Col>
                    </Row>
                </div>
            </div>

            {/* List Section */}
            {loading ? (
                <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>
            ) : bills.length === 0 ? (
                <div className="text-center py-5 text-muted">
                    <div className="mb-3 opacity-25" style={{ fontSize: '3rem' }}><FaSearch /></div>
                    <p>No bills found matching {search || 'your criteria'}.</p>
                </div>
            ) : (
                <div className="card border-0 shadow-sm">
                    <div className="table-responsive">
                        <table className="table align-middle mb-0">
                            <thead className="bg-light text-uppercase text-secondary small">
                                <tr>
                                    <th className="ps-4 border-0 py-3">Invoice ID</th>
                                    <th className="border-0 py-3">Type</th>
                                    <th className="border-0 py-3">Amount</th>
                                    <th className="border-0 py-3">Due Date</th>
                                    <th className="border-0 py-3">Status</th>
                                    <th className="border-0 py-3 text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bills.map((bill) => (
                                    <tr key={bill._id}>
                                        <td className="ps-4 fw-medium"><span className="text-muted">#</span>{bill._id.substring(0, 8)}</td>
                                        <td>{bill.billType}</td>
                                        <td className="fw-bold">${bill.amount}</td>
                                        <td className="text-secondary">{new Date(bill.dueDate).toLocaleDateString()}</td>
                                        <td>
                                            <span
                                                className={`badge rounded-pill fw-normal px-3 py-2 `}
                                                style={{
                                                    backgroundColor: bill.status === 'paid' ? 'rgba(16, 185, 129, 0.1)' : bill.status === 'overdue' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                                    color: bill.status === 'paid' ? '#10b981' : bill.status === 'overdue' ? '#ef4444' : '#f59e0b',
                                                    border: `1px solid ${bill.status === 'paid' ? 'rgba(16, 185, 129, 0.2)' : bill.status === 'overdue' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
                                                }}
                                            >
                                                {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="text-end pe-4">
                                            {bill.status === 'unpaid' && user.role !== 'admin' && (
                                                <Button size="sm" variant="primary" className="me-2" onClick={() => handlePay(bill._id)}>
                                                    <FaCreditCard className="me-1" /> Pay
                                                </Button>
                                            )}
                                            {bill.status === 'paid' && (
                                                <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => downloadPDF(bill)}>
                                                    <FaDownload size={14} />
                                                </Button>
                                            )}
                                            {user.role === 'admin' && (
                                                <>
                                                    <Button size="sm" variant="light" className="me-2 text-primary" onClick={() => handleEditClick(bill)}>
                                                        <FaEdit />
                                                    </Button>
                                                    <Button size="sm" variant="light" className="text-danger" onClick={() => deleteBill(bill._id)}>
                                                        <FaTrash />
                                                    </Button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="card-footer bg-white border-0 py-3">
                        <small className="text-muted">Showing {bills.length} entries</small>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
                <Modal.Header closeButton className="border-0 pb-0">
                    <Modal.Title className="fw-bold">Update Bill</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {editBillData && (
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label className="small text-uppercase fw-bold text-muted">Amount</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text className="bg-light border-end-0">$</InputGroup.Text>
                                    <Form.Control
                                        type="number"
                                        value={editBillData.amount}
                                        onChange={(e) => setEditBillData({ ...editBillData, amount: e.target.value })}
                                        className="border-start-0"
                                    />
                                </InputGroup>
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="small text-uppercase fw-bold text-muted">Status</Form.Label>
                                <Form.Select
                                    value={editBillData.status}
                                    onChange={(e) => setEditBillData({ ...editBillData, status: e.target.value })}
                                >
                                    <option value="unpaid">Unpaid</option>
                                    <option value="paid">Paid</option>
                                    <option value="overdue">Overdue</option>
                                </Form.Select>
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label className="small text-uppercase fw-bold text-muted">Due Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    value={editBillData.dueDate.split('T')[0]}
                                    onChange={(e) => setEditBillData({ ...editBillData, dueDate: e.target.value })}
                                />
                            </Form.Group>
                        </Form>
                    )}
                </Modal.Body>
                <Modal.Footer className="border-0 pt-0">
                    <Button variant="light" onClick={() => setShowEdit(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleEditSubmit}>Save Changes</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default BillListScreen;
