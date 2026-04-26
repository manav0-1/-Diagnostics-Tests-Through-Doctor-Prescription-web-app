import React, { useState, useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UploadCloud, FileText, CheckCircle, X } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const UploadPrescription = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const fileInputRef = useRef(null);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            if (selectedFile.type.startsWith('image/')) {
                setPreview(URL.createObjectURL(selectedFile));
            } else {
                setPreview(null);
            }
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.currentTarget.classList.add('drag-active');
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-active');
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-active');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            setFile(droppedFile);
            if (droppedFile.type.startsWith('image/')) {
                setPreview(URL.createObjectURL(droppedFile));
            } else {
                setPreview(null);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setError('Please select a file to upload');
            return;
        }

        const formData = new FormData();
        formData.append('prescription', file);

        setLoading(true);
        setError('');

        try {
            await axios.post('/api/orders', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setSuccess(true);
            setLoading(false);
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'Failed to upload prescription');
        }
    };

    const removeFile = () => {
        setFile(null);
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    if (!user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2>Please Login</h2>
                <p>You need to be logged in to upload a prescription.</p>
                <button onClick={() => navigate('/login')} className="btn btn-primary mt-4">Login</button>
            </div>
        );
    }

    return (
        <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
            <div className="glass-panel" style={{ padding: '2.5rem' }}>
                <h2 style={{ marginBottom: '0.5rem' }}>Upload Prescription</h2>
                <p style={{ marginBottom: '2rem' }}>Upload a clear image or PDF of your doctor's prescription to order your tests.</p>

                {error && <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', marginBottom: '1.5rem' }}>{error}</div>}
                
                {success ? (
                    <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                        <CheckCircle size={64} color="#10b981" style={{ margin: '0 auto 1.5rem auto' }} />
                        <h3>Upload Successful!</h3>
                        <p>Your prescription has been received. Redirecting to dashboard...</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {!file ? (
                            <div 
                                className="upload-area" 
                                onDragOver={handleDragOver} 
                                onDragLeave={handleDragLeave} 
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current.click()}
                            >
                                <UploadCloud className="upload-icon" />
                                <h3>Drag & Drop your prescription here</h3>
                                <p style={{ marginTop: '0.5rem' }}>or click to browse from your device</p>
                                <p style={{ fontSize: '0.75rem', marginTop: '1rem', color: 'var(--text-secondary)' }}>Supported formats: JPG, PNG, PDF (Max 5MB)</p>
                            </div>
                        ) : (
                            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--border-color)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    {preview ? (
                                        <img src={preview} alt="Preview" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                                    ) : (
                                        <div style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}>
                                            <FileText size={32} color="var(--text-secondary)" />
                                        </div>
                                    )}
                                    <div>
                                        <p style={{ fontWeight: '600', margin: 0, color: 'var(--text-primary)' }}>{file.name}</p>
                                        <p style={{ fontSize: '0.75rem', margin: 0 }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                </div>
                                <button type="button" onClick={removeFile} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                    <X size={24} />
                                </button>
                            </div>
                        )}

                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            style={{ display: 'none' }} 
                            onChange={handleFileChange} 
                            accept=".jpg,.jpeg,.png,.pdf" 
                        />

                        <button 
                            type="submit" 
                            className="btn btn-primary" 
                            style={{ width: '100%', marginTop: '2rem' }}
                            disabled={!file || loading}
                        >
                            {loading ? 'Uploading...' : 'Submit Prescription'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default UploadPrescription;
