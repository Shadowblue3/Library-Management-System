import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('librarian');
    const [error, setError] = useState('');
    const { signup } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await signup(username, password, role);
        } catch (err) {
            setError(err);
        }
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

                .lib-page {
                    min-height: 100vh;
                    background-color: #1a1208;
                    background-image:
                        radial-gradient(ellipse at 20% 50%, rgba(101, 67, 33, 0.25) 0%, transparent 60%),
                        radial-gradient(ellipse at 80% 20%, rgba(139, 90, 43, 0.15) 0%, transparent 50%),
                        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 20px;
                    font-family: 'EB Garamond', Georgia, serif;
                }

                .lib-card {
                    width: 100%;
                    max-width: 420px;
                    background: linear-gradient(160deg, #fdf6e3 0%, #f5e9c8 100%);
                    border-radius: 2px;
                    box-shadow:
                        0 0 0 1px rgba(101, 67, 33, 0.3),
                        0 4px 6px rgba(0,0,0,0.3),
                        0 20px 60px rgba(0,0,0,0.5),
                        inset 0 1px 0 rgba(255,255,255,0.6);
                    padding: 48px 44px 40px;
                    position: relative;
                    overflow: hidden;
                }

                .lib-card::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, #8b4513, #c8860a, #8b4513);
                }

                .lib-card::after {
                    content: '';
                    position: absolute;
                    bottom: -60px; right: -60px;
                    width: 200px; height: 200px;
                    background: radial-gradient(circle, rgba(139, 90, 43, 0.08) 0%, transparent 70%);
                    pointer-events: none;
                }

                .lib-emblem {
                    text-align: center;
                    margin-bottom: 8px;
                }

                .lib-emblem svg {
                    width: 48px;
                    height: 48px;
                    color: #8b4513;
                }

                .lib-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: #8b4513;
                    text-align: center;
                    margin: 0 0 4px;
                }

                .lib-subtitle {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 26px;
                    font-weight: 400;
                    color: #2c1a0e;
                    text-align: center;
                    margin: 0 0 32px;
                    line-height: 1.2;
                }

                .lib-divider {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 28px;
                }

                .lib-divider-line {
                    flex: 1;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, rgba(139, 69, 19, 0.3), transparent);
                }

                .lib-divider-ornament {
                    color: #c8860a;
                    font-size: 16px;
                    line-height: 1;
                }

                .lib-field {
                    margin-bottom: 20px;
                }

                .lib-label {
                    display: block;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: #6b3a1f;
                    margin-bottom: 8px;
                }

                .lib-input,
                .lib-select {
                    width: 100%;
                    padding: 10px 14px;
                    background: rgba(255, 255, 255, 0.6);
                    border: 1px solid rgba(139, 69, 19, 0.3);
                    border-bottom: 2px solid rgba(139, 69, 19, 0.4);
                    border-radius: 1px;
                    font-family: 'EB Garamond', Georgia, serif;
                    font-size: 16px;
                    color: #2c1a0e;
                    outline: none;
                    transition: all 0.2s ease;
                    box-sizing: border-box;
                    appearance: none;
                    -webkit-appearance: none;
                }

                .lib-input::placeholder {
                    color: rgba(101, 67, 33, 0.35);
                    font-style: italic;
                }

                .lib-input:focus,
                .lib-select:focus {
                    background: rgba(255, 255, 255, 0.85);
                    border-color: rgba(139, 69, 19, 0.5);
                    border-bottom-color: #8b4513;
                    box-shadow: 0 2px 0 0 rgba(139, 69, 19, 0.15);
                }

                .lib-select-wrapper {
                    position: relative;
                }

                .lib-select-wrapper::after {
                    content: '▾';
                    position: absolute;
                    right: 14px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #8b4513;
                    font-size: 14px;
                    pointer-events: none;
                }

                .lib-role-hint {
                    font-family: 'EB Garamond', Georgia, serif;
                    font-size: 13px;
                    font-style: italic;
                    color: rgba(101, 67, 33, 0.55);
                    margin-top: 6px;
                }

                .lib-error {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    background: rgba(180, 60, 30, 0.08);
                    border: 1px solid rgba(180, 60, 30, 0.25);
                    border-left: 3px solid #b43c1e;
                    border-radius: 1px;
                    padding: 10px 14px;
                    margin-bottom: 20px;
                    font-family: 'EB Garamond', Georgia, serif;
                    font-size: 15px;
                    color: #8b2010;
                    font-style: italic;
                }

                .lib-btn {
                    width: 100%;
                    padding: 13px 24px;
                    background: linear-gradient(135deg, #2a5c2a 0%, #1a3d1a 100%);
                    color: #f0f7e6;
                    border: none;
                    border-radius: 1px;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 14px;
                    font-weight: 600;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    cursor: pointer;
                    margin-top: 8px;
                    box-shadow:
                        0 1px 0 rgba(255,255,255,0.1) inset,
                        0 3px 12px rgba(0,0,0,0.3);
                    transition: all 0.2s ease;
                    position: relative;
                    overflow: hidden;
                }

                .lib-btn::before {
                    content: '';
                    position: absolute;
                    top: 0; left: -100%;
                    width: 100%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
                    transition: left 0.4s ease;
                }

                .lib-btn:hover {
                    background: linear-gradient(135deg, #336633 0%, #224422 100%);
                    box-shadow: 0 1px 0 rgba(255,255,255,0.1) inset, 0 5px 20px rgba(0,0,0,0.4);
                    transform: translateY(-1px);
                }

                .lib-btn:hover::before {
                    left: 100%;
                }

                .lib-btn:active {
                    transform: translateY(0);
                }

                .lib-footer {
                    margin-top: 24px;
                    text-align: center;
                    font-family: 'EB Garamond', Georgia, serif;
                    font-size: 15px;
                    color: #7a5c3a;
                    font-style: italic;
                }

                .lib-footer a {
                    color: #8b4513;
                    text-decoration: none;
                    font-weight: 500;
                    font-style: normal;
                    border-bottom: 1px solid rgba(139, 69, 19, 0.3);
                    padding-bottom: 1px;
                    transition: border-color 0.2s ease, color 0.2s ease;
                }

                .lib-footer a:hover {
                    color: #c8860a;
                    border-bottom-color: #c8860a;
                }
            `}</style>

            <div className="lib-page">
                <div className="lib-card">
                    <div className="lib-emblem">
                        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
                            <rect x="8" y="10" width="8" height="28" rx="1" strokeWidth="1.5"/>
                            <rect x="20" y="10" width="8" height="28" rx="1" strokeWidth="1.5"/>
                            <rect x="32" y="10" width="8" height="28" rx="1" strokeWidth="1.5"/>
                            <line x1="6" y1="38" x2="42" y2="38" strokeWidth="1.5"/>
                            <path d="M20 10 Q24 6 28 10" strokeWidth="1.5" fill="none"/>
                        </svg>
                    </div>

                    <p className="lib-title">Library Management</p>
                    <h1 className="lib-subtitle">Register Account</h1>

                    <div className="lib-divider">
                        <div className="lib-divider-line"/>
                        <span className="lib-divider-ornament">✦</span>
                        <div className="lib-divider-line"/>
                    </div>

                    {error && (
                        <div className="lib-error">
                            <span>⚠</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="lib-field">
                            <label className="lib-label">Username</label>
                            <input
                                className="lib-input"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Choose a username"
                                required
                            />
                        </div>
                        <div className="lib-field">
                            <label className="lib-label">Password</label>
                            <input
                                className="lib-input"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                required
                            />
                        </div>
                        <div className="lib-field">
                            <label className="lib-label">Role</label>
                            <div className="lib-select-wrapper">
                                <select
                                    className="lib-select"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="librarian">Librarian</option>
                                    <option value="admin">Administrator</option>
                                </select>
                            </div>
                            <p className="lib-role-hint">
                                {role === 'admin'
                                    ? 'Full access to manage collections, staff, and system settings.'
                                    : 'Access to manage books, members, and daily operations.'}
                            </p>
                        </div>
                        <button type="submit" className="lib-btn">
                            Create Account
                        </button>
                    </form>

                    <p className="lib-footer">
                        Already a member? <Link to="/login">Sign in here</Link>
                    </p>
                </div>
            </div>
        </>
    );
};

export default Signup;