import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const Members = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: ''
    });

    const fetchMembers = async () => {
        try {
            const { data } = await API.get('/members');
            setMembers(data);
        } catch (err) {
            setError('Failed to fetch members');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMembers(); }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/members', formData);
            alert('Member registered successfully');
            setFormData({ first_name: '', last_name: '', email: '', phone: '' });
            fetchMembers();
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to register member');
        }
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                .pg-root {
                    min-height: 100vh;
                    background-color: #1a1208;
                    background-image:
                        radial-gradient(ellipse at 15% 40%, rgba(42, 92, 42, 0.18) 0%, transparent 55%),
                        radial-gradient(ellipse at 85% 10%, rgba(139, 90, 43, 0.12) 0%, transparent 50%);
                    font-family: 'EB Garamond', Georgia, serif;
                    color: #f0e6cc;
                }

                /* HEADER */
                .pg-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 20px 40px;
                    border-bottom: 1px solid rgba(200, 134, 10, 0.2);
                    background: rgba(15, 10, 4, 0.5);
                    backdrop-filter: blur(8px);
                    position: sticky;
                    top: 0;
                    z-index: 10;
                }

                .pg-back-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: rgba(240, 230, 204, 0.55);
                    text-decoration: none;
                    font-size: 13px;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    transition: color 0.2s ease;
                }
                .pg-back-link:hover { color: #c8860a; }
                .pg-back-link svg { width: 14px; height: 14px; }

                .pg-header-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 18px;
                    font-weight: 600;
                    letter-spacing: 0.06em;
                    color: #f0e6cc;
                }

                .pg-header-sub {
                    font-size: 12px;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: #c8860a;
                    opacity: 0.75;
                    text-align: right;
                }

                /* MAIN */
                .pg-main {
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 48px 40px;
                }

                /* PAGE HEADING */
                .pg-heading-wrap {
                    margin-bottom: 40px;
                }
                .pg-eyebrow {
                    font-size: 12px;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: #c8860a;
                    opacity: 0.8;
                    margin-bottom: 8px;
                }
                .pg-heading {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: clamp(28px, 4vw, 42px);
                    font-weight: 400;
                    color: #f0e6cc;
                    line-height: 1.1;
                    margin-bottom: 14px;
                }
                .pg-heading em { font-style: italic; color: #c8860a; }
                .pg-rule {
                    width: 60px; height: 2px;
                    background: linear-gradient(90deg, #c8860a, transparent);
                    border: none;
                }

                /* SECTION LABEL */
                .pg-section-head {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 20px;
                }
                .pg-section-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: rgba(240, 230, 204, 0.45);
                    white-space: nowrap;
                }
                .pg-section-line {
                    flex: 1; height: 1px;
                    background: linear-gradient(90deg, rgba(200, 134, 10, 0.25), transparent);
                }

                /* FORM PANEL */
                .pg-form-panel {
                    background: rgba(30, 20, 8, 0.7);
                    border: 1px solid rgba(200, 134, 10, 0.15);
                    border-top: 2px solid rgba(42, 92, 42, 0.7);
                    border-radius: 3px;
                    padding: 32px;
                    margin-bottom: 48px;
                }

                .pg-form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin-bottom: 24px;
                }

                .pg-field {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }

                .pg-label {
                    font-size: 11px;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: rgba(200, 134, 10, 0.75);
                }

                .pg-input {
                    background: rgba(15, 10, 4, 0.6);
                    border: 1px solid rgba(200, 134, 10, 0.18);
                    border-radius: 2px;
                    padding: 10px 14px;
                    color: #f0e6cc;
                    font-family: 'EB Garamond', Georgia, serif;
                    font-size: 15px;
                    outline: none;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease;
                    width: 100%;
                }
                .pg-input::placeholder { color: rgba(240, 230, 204, 0.25); font-style: italic; }
                .pg-input:focus {
                    border-color: rgba(42, 92, 42, 0.7);
                    box-shadow: 0 0 0 3px rgba(42, 92, 42, 0.1);
                }

                .pg-submit-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 11px 28px;
                    background: rgba(42, 92, 42, 0.2);
                    border: 1px solid rgba(42, 92, 42, 0.55);
                    border-radius: 2px;
                    color: #a8d4a8;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .pg-submit-btn:hover {
                    background: rgba(42, 92, 42, 0.35);
                    border-color: rgba(42, 92, 42, 0.85);
                    color: #c8f0c8;
                    box-shadow: 0 4px 20px rgba(42, 92, 42, 0.2);
                }

                /* ERROR */
                .pg-error {
                    background: rgba(180, 40, 40, 0.1);
                    border: 1px solid rgba(180, 40, 40, 0.3);
                    border-radius: 2px;
                    padding: 12px 16px;
                    color: #f08080;
                    font-size: 14px;
                    margin-bottom: 24px;
                }

                /* TABLE */
                .pg-table-wrap {
                    overflow-x: auto;
                    border-radius: 3px;
                    border: 1px solid rgba(200, 134, 10, 0.12);
                }

                .pg-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 14.5px;
                }

                .pg-table thead {
                    background: rgba(15, 10, 4, 0.7);
                    border-bottom: 1px solid rgba(200, 134, 10, 0.2);
                }

                .pg-table th {
                    padding: 14px 18px;
                    text-align: left;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: rgba(200, 134, 10, 0.75);
                }

                .pg-table tbody tr {
                    border-bottom: 1px solid rgba(200, 134, 10, 0.07);
                    transition: background 0.15s ease;
                }
                .pg-table tbody tr:last-child { border-bottom: none; }
                .pg-table tbody tr:hover { background: rgba(200, 134, 10, 0.04); }

                .pg-table td {
                    padding: 13px 18px;
                    color: rgba(240, 230, 204, 0.8);
                    vertical-align: middle;
                }

                .pg-table td:first-child {
                    color: rgba(200, 134, 10, 0.6);
                    font-size: 13px;
                    font-family: 'Playfair Display', Georgia, serif;
                }

                .pg-member-name {
                    color: #f0e6cc !important;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 15px !important;
                }

                .pg-tag {
                    display: inline-block;
                    padding: 2px 8px;
                    background: rgba(42, 92, 42, 0.12);
                    border: 1px solid rgba(42, 92, 42, 0.3);
                    border-radius: 20px;
                    font-size: 12px;
                    color: #a8d4a8;
                    letter-spacing: 0.04em;
                }

                /* LOADING */
                .pg-loading {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 100vh;
                    background: #1a1208;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 18px;
                    color: rgba(200, 134, 10, 0.7);
                    letter-spacing: 0.15em;
                }

                /* FOOTER */
                .pg-footer {
                    margin-top: 64px;
                    padding-top: 24px;
                    border-top: 1px solid rgba(200, 134, 10, 0.1);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    opacity: 0.35;
                }
                .pg-footer-line { flex: 1; height: 1px; background: rgba(200, 134, 10, 0.2); }
                .pg-footer-text {
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                }

                @media (max-width: 640px) {
                    .pg-header { padding: 16px 20px; }
                    .pg-main { padding: 32px 20px; }
                    .pg-form-grid { grid-template-columns: 1fr; }
                }
            `}</style>

            {loading ? (
                <div className="pg-loading">Loading members…</div>
            ) : (
                <div className="pg-root">
                    <header className="pg-header">
                        <Link to="/" className="pg-back-link">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="15 18 9 12 15 6"/>
                            </svg>
                            Dashboard
                        </Link>
                        <div style={{ textAlign: 'right' }}>
                            <div className="pg-header-title">Bibliotheca</div>
                            <div className="pg-header-sub">Member Registry</div>
                        </div>
                    </header>

                    <main className="pg-main">
                        <div className="pg-heading-wrap">
                            <p className="pg-eyebrow">Library Management</p>
                            <h1 className="pg-heading">Member <em>Registry</em></h1>
                            <hr className="pg-rule" />
                        </div>

                        {error && <div className="pg-error">{error}</div>}

                        {/* Register Form */}
                        <div className="pg-section-head">
                            <span className="pg-section-title">Register New Member</span>
                            <div className="pg-section-line" />
                        </div>

                        <div className="pg-form-panel">
                            <form onSubmit={handleSubmit}>
                                <div className="pg-form-grid">
                                    <div className="pg-field">
                                        <label className="pg-label">First Name</label>
                                        <input className="pg-input" name="first_name" placeholder="Given name" value={formData.first_name} onChange={handleChange} required />
                                    </div>
                                    <div className="pg-field">
                                        <label className="pg-label">Last Name</label>
                                        <input className="pg-input" name="last_name" placeholder="Family name" value={formData.last_name} onChange={handleChange} required />
                                    </div>
                                    <div className="pg-field">
                                        <label className="pg-label">Email Address</label>
                                        <input className="pg-input" name="email" type="email" placeholder="member@example.com" value={formData.email} onChange={handleChange} required />
                                    </div>
                                    <div className="pg-field">
                                        <label className="pg-label">Phone (optional)</label>
                                        <input className="pg-input" name="phone" placeholder="+91 00000 00000" value={formData.phone} onChange={handleChange} />
                                    </div>
                                </div>
                                <button type="submit" className="pg-submit-btn">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                        <circle cx="9" cy="7" r="4"/>
                                        <line x1="19" y1="8" x2="19" y2="14"/>
                                        <line x1="22" y1="11" x2="16" y2="11"/>
                                    </svg>
                                    Register Member
                                </button>
                            </form>
                        </div>

                        {/* Members Table */}
                        <div className="pg-section-head">
                            <span className="pg-section-title">All Members</span>
                            <div className="pg-section-line" />
                        </div>

                        <div className="pg-table-wrap">
                            <table className="pg-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {members.map(member => (
                                        <tr key={member.MEMBER_ID}>
                                            <td>#{member.MEMBER_ID}</td>
                                            <td className="pg-member-name">{member.FIRST_NAME} {member.LAST_NAME}</td>
                                            <td>{member.EMAIL}</td>
                                            <td>{member.PHONE || <span style={{ opacity: 0.35, fontStyle: 'italic' }}>—</span>}</td>
                                            <td>
                                                <span className="pg-tag">
                                                    {new Date(member.REGISTRATION_DATE).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="pg-footer">
                            <div className="pg-footer-line" />
                            <span className="pg-footer-text">✦ Bibliotheca ✦</span>
                            <div className="pg-footer-line" />
                        </div>
                    </main>
                </div>
            )}
        </>
    );
};

export default Members;