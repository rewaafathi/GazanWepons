// frontend/src/pages/Marketplace.jsx
import './Login.css';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Marketplace.css';

const Marketplace = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        // التحقق من تسجيل الدخول
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (!token) {
            alert('يجب تسجيل الدخول أولاً');
            navigate('/login');
            return;
        }

        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="marketplace-page">
            <nav className="marketplace-nav">
                <h2>Gazan Weapons Marketplace</h2>
                {user && (
                    <div className="user-info">
                        <span>مرحباً، {user.username}</span>
                        <button onClick={handleLogout} className="logout-btn">
                            تسجيل الخروج
                        </button>
                    </div>
                )}
            </nav>

            <div className="marketplace-content">
                <h1>السوق</h1>
                <p>قريباً سنعرض المنتجات هنا...</p>
                
                {user && (
                    <div className="user-details">
                        <h3>بيانات المستخدم:</h3>
                        <p><strong>الاسم:</strong> {user.username}</p>
                        <p><strong>البريد:</strong> {user.email}</p>
                        <p><strong>الدور:</strong> {user.role}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Marketplace;
