import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Eye, Edit } from 'lucide-react';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const { user } = useContext(AuthContext);

    // Form state for updating order
    const [status, setStatus] = useState('');
    const [price, setPrice] = useState('');
    const [testsInput, setTestsInput] = useState('');
    const [adminNotes, setAdminNotes] = useState('');

    useEffect(() => {
        fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('/api/orders');
            setOrders(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching all orders:', error);
            setLoading(false);
        }
    };

    const handleSelectOrder = (order) => {
        setSelectedOrder(order);
        setStatus(order.status);
        setPrice(order.price || '');
        setTestsInput(order.tests ? order.tests.join(', ') : '');
        setAdminNotes(order.adminNotes || '');
    };

    const handleUpdateOrder = async (e) => {
        e.preventDefault();
        try {
            const testsArray = testsInput.split(',').map(t => t.trim()).filter(t => t !== '');
            const payload = {
                status,
                price: price ? Number(price) : null,
                tests: testsArray,
                adminNotes
            };

            await axios.put(`/api/orders/${selectedOrder._id}/status`, payload);
            setSelectedOrder(null);
            fetchOrders(); // Refresh list
        } catch (error) {
            console.error('Error updating order:', error);
            alert('Failed to update order');
        }
    };

    if (!user || user.role !== 'admin') return <div className="container mt-8 text-center text-red-500">Access Denied. Admins only.</div>;

    return (
        <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Admin Control Panel</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Orders List */}
                <div className="glass-panel" style={{ padding: '1.5rem', maxHeight: '80vh', overflowY: 'auto' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>All Prescriptions</h3>
                    {loading ? <p>Loading...</p> : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {orders.map(order => (
                                <div 
                                    key={order._id} 
                                    style={{ 
                                        padding: '1rem', 
                                        background: selectedOrder?._id === order._id ? 'rgba(14, 165, 233, 0.1)' : 'rgba(255,255,255,0.02)', 
                                        border: `1px solid ${selectedOrder?._id === order._id ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                    onClick={() => handleSelectOrder(order)}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: '600' }}>{order.patient?.name || 'Unknown Patient'}</span>
                                        <span className={`badge ${order.status}`}>{order.status}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                        <span>ID: {order._id.substring(0,6)}...</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Order Editor */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    {selectedOrder ? (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                                <h3>Edit Order Details</h3>
                                <a href={selectedOrder.prescriptionUrl} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                    <Eye size={16} /> View Rx
                                </a>
                            </div>

                            <form onSubmit={handleUpdateOrder}>
                                <div className="form-group">
                                    <label className="form-label">Status</label>
                                    <select 
                                        className="form-input" 
                                        value={status} 
                                        onChange={(e) => setStatus(e.target.value)}
                                        style={{ appearance: 'auto' }}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved (Awaiting Payment/Processing)</option>
                                        <option value="completed">Completed</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Assigned Tests (comma separated)</label>
                                    <input 
                                        type="text" 
                                        className="form-input" 
                                        value={testsInput} 
                                        onChange={(e) => setTestsInput(e.target.value)} 
                                        placeholder="e.g. Complete Blood Count, Lipid Profile"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Total Price ($)</label>
                                    <input 
                                        type="number" 
                                        className="form-input" 
                                        value={price} 
                                        onChange={(e) => setPrice(e.target.value)} 
                                        placeholder="0.00"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Notes for Patient</label>
                                    <textarea 
                                        className="form-input" 
                                        value={adminNotes} 
                                        onChange={(e) => setAdminNotes(e.target.value)} 
                                        rows="3"
                                        placeholder="Add instructions or reasons for rejection..."
                                    ></textarea>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                        Save Changes
                                    </button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
                            <Edit size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                            <p>Select an order from the list to review and update.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
