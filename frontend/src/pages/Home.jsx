import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, UploadCloud, ShieldCheck, Clock } from 'lucide-react';

const Home = () => {
    return (
        <div className="container animate-fade-in" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', marginBottom: '2rem' }}>
                    <Activity size={40} color="#0ea5e9" />
                </div>
                <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #f0f4f8, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Next-Gen Diagnostic Orders
                </h1>
                <p style={{ fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                    Upload your doctor's prescription securely and let us handle the rest. Get your diagnostic tests ordered from certified labs in minutes.
                </p>
                
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '5rem' }}>
                    <Link to="/upload" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        <UploadCloud size={20} /> Upload Prescription
                    </Link>
                    <Link to="/register" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        Create Account
                    </Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <UploadCloud size={32} color="#0ea5e9" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.25rem' }}>Easy Upload</h3>
                        <p style={{ fontSize: '0.875rem' }}>Simply drag and drop your prescription image or PDF. Our platform securely encrypts and stores your data.</p>
                    </div>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <Clock size={32} color="#0ea5e9" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.25rem' }}>Fast Processing</h3>
                        <p style={{ fontSize: '0.875rem' }}>Our team reviews your prescription and sets up your test orders quickly so you don't have to wait.</p>
                    </div>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <ShieldCheck size={32} color="#0ea5e9" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.25rem' }}>Secure & Private</h3>
                        <p style={{ fontSize: '0.875rem' }}>Your health data is protected with enterprise-grade security and strict privacy policies.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
