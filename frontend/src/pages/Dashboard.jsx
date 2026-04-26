import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FileText, Eye } from 'lucide-react';

const Dashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await axios.get('/api/orders/myorders');
                setOrders(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching orders:', error);
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (!user) return <div className="container mt-8 text-center">Please login to view your dashboard.</div>;

    return (
        <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>My Prescriptions & Orders</h2>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem' }}>Loading your orders...</div>
            ) : orders.length === 0 ? (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
                    <FileText size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem auto' }} />
                    <h3>No orders found</h3>
                    <p>You haven't uploaded any prescriptions yet.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {orders.map((order) => (
                        <div key={order._id} className="glass-panel order-card">
                            <div className="order-header">
                                <div>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Order ID: {order._id.substring(0, 8)}...</span>
                                    <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem' }}>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <span className={`badge ${order.status}`}>{order.status}</span>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                <div style={{ width: '80px', height: '100px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', overflow: 'hidden', flexShrink: 0 }}>
                                    {order.prescriptionUrl.match(/\.(jpeg|jpg|gif|png)$/i) != null ? (
                                        <img src={order.prescriptionUrl} alt="Prescription" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <FileText size={32} color="var(--text-secondary)" />
                                        </div>
                                    )}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ marginBottom: '0.5rem' }}>Prescription Details</h4>
                                    {order.tests && order.tests.length > 0 ? (
                                        <div style={{ marginBottom: '1rem' }}>
                                            <p style={{ fontSize: '0.875rem', margin: '0 0 0.5rem 0', color: 'var(--text-secondary)' }}>Assigned Tests:</p>
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                {order.tests.map((test, index) => (
                                                    <span key={index} style={{ background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                                                        {test}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Pending lab review for test assignment.</p>
                                    )}

                                    {order.price && (
                                        <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '6px', display: 'inline-block' }}>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Total Price: </span>
                                            <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>${order.price}</span>
                                        </div>
                                    )}

                                    {order.adminNotes && (
                                        <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', borderLeft: '3px solid var(--accent-primary)' }}>
                                            <p style={{ fontSize: '0.75rem', margin: 0, color: 'var(--text-secondary)' }}>Lab Notes:</p>
                                            <p style={{ fontSize: '0.875rem', margin: '0.25rem 0 0 0' }}>{order.adminNotes}</p>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <a href={order.prescriptionUrl} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                                        <Eye size={16} /> View
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
