
import React from 'react';
import { Card } from 'react-bootstrap';

const StatCard = ({ title, value, icon, color, subtext }) => {
    return (
        <Card className="h-100 border-0 shadow-sm stat-card card-hover" style={{ borderRadius: '16px' }}>
            <Card.Body className="p-4 d-flex align-items-center justify-content-between">
                <div>
                    <p className="text-secondary text-uppercase fw-bold mb-1" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>
                        {title}
                    </p>
                    <h3 className="fw-bold mb-0 display-6" style={{ fontSize: '1.75rem' }}>
                        {value}
                    </h3>
                    {subtext && <small className="text-muted mt-2 d-block">{subtext}</small>}
                </div>
                <div
                    className={`d-flex align-items-center justify-content-center rounded-3`}
                    style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: `${color}15`,
                        color: color
                    }}
                >
                    {React.cloneElement(icon, { size: 28 })}
                </div>
            </Card.Body>
        </Card>
    );
};

export default StatCard;
