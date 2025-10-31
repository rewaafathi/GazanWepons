// frontend/src/pages/Login.jsx
import './Login.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await loginUser(formData);
            console.log('✅ Login successful:', response);
            
            // حفظ البيانات في localStorage
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            alert('تم تسجيل الدخول بنجاح!');
            navigate('/marketplace');
        } catch (err) {
            console.error('❌ Login error:', err);
            setError(err.error || 'فشل تسجيل الدخول، تحقق من بياناتك');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h1>تسجيل الدخول</h1>
                <p className="subtitle">مرحباً بعودتك إلى Gazan Weapons</p>
                
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">البريد الإلكتروني</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">كلمة المرور</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="أدخل كلمة المرور"
                            required
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'جاري تسجيل الدخول...' : 'دخول'}
                    </button>
                </form>

                <p className="register-link">
                    ليس لديك حساب؟ <a href="/register">إنشاء حساب جديد</a>
                </p>
            </div>
        </div>
    );
};

export default Login;
