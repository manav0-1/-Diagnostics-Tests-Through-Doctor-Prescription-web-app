import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, LogOut, User, UploadCloud, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="brand">
                    <Activity color="#0ea5e9" size={28} />
                    <span>Medixa</span>
                </Link>
                <div className="nav-links">
                    {user ? (
                        <>
                            {user.role === 'admin' ? (
                                <Link to="/admin" className="nav-link flex items-center gap-2"><LayoutDashboard size={18}/> Admin</Link>
                            ) : (
                                <>
                                    <Link to="/upload" className="nav-link flex items-center gap-2"><UploadCloud size={18}/> Upload</Link>
                                    <Link to="/dashboard" className="nav-link flex items-center gap-2"><LayoutDashboard size={18}/> Dashboard</Link>
                                </>
                            )}
                            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 1rem' }}>
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
