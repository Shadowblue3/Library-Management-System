import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const quickActions = [
    {
        label: 'View Books',
        description: 'Browse the full catalogue',
        to: '/books',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
        ),
        role: 'all',
        accent: '#c8860a',
    },
    {
        label: 'Add New Book',
        description: 'Register a new title',
        to: '/books/add',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                <line x1="12" y1="8" x2="12" y2="14"/>
                <line x1="9" y1="11" x2="15" y2="11"/>
            </svg>
        ),
        role: 'admin',
        accent: '#8b4513',
        adminOnly: true,
    },
    {
        label: 'Manage Members',
        description: 'View & edit member profiles',
        to: '/members',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
        ),
        role: 'all',
        accent: '#2a5c2a',
    },
    {
        label: 'Issue / Return Books',
        description: 'Track loans & returns',
        to: '/transactions',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="17 1 21 5 17 9"/>
                <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                <polyline points="7 23 3 19 7 15"/>
                <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
        ),
        role: 'all',
        accent: '#1a4a6b',
    },
];

const Dashboard = () => {
    const { user, logout } = useAuth();
    const isAdmin = user?.role === 'admin';

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                .dash-root {
                    min-height: 100vh;
                    background-color: #1a1208;
                    background-image:
                        radial-gradient(ellipse at 15% 40%, rgba(101, 67, 33, 0.22) 0%, transparent 55%),
                        radial-gradient(ellipse at 85% 10%, rgba(139, 90, 43, 0.12) 0%, transparent 50%),
                        radial-gradient(ellipse at 60% 90%, rgba(42, 92, 42, 0.1) 0%, transparent 45%);
                    font-family: 'EB Garamond', Georgia, serif;
                    color: #f0e6cc;
                }

                /* ── HEADER ── */
                .dash-header {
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

                .dash-header-brand {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }

                .dash-header-brand svg {
                    width: 32px;
                    height: 32px;
                    color: #c8860a;
                    flex-shrink: 0;
                }

                .dash-header-name {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 18px;
                    font-weight: 600;
                    letter-spacing: 0.08em;
                    color: #f0e6cc;
                    line-height: 1.1;
                }

                .dash-header-tagline {
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                    opacity: 0.8;
                }

                .dash-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }

                .dash-user-chip {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: rgba(200, 134, 10, 0.1);
                    border: 1px solid rgba(200, 134, 10, 0.25);
                    border-radius: 40px;
                    padding: 6px 14px 6px 8px;
                }

                .dash-user-avatar {
                    width: 30px;
                    height: 30px;
                    background: linear-gradient(135deg, #8b4513, #c8860a);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    font-weight: 600;
                    color: #fdf6e3;
                }

                .dash-user-info {
                    line-height: 1.2;
                }

                .dash-user-name {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 14px;
                    font-weight: 600;
                    color: #f0e6cc;
                }

                .dash-user-role {
                    font-size: 11px;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    color: #c8860a;
                }

                .dash-logout-btn {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 16px;
                    background: transparent;
                    border: 1px solid rgba(200, 100, 60, 0.35);
                    border-radius: 2px;
                    color: #e08060;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .dash-logout-btn svg {
                    width: 14px;
                    height: 14px;
                }

                .dash-logout-btn:hover {
                    background: rgba(200, 80, 40, 0.15);
                    border-color: rgba(200, 80, 40, 0.6);
                    color: #f08070;
                }

                /* ── MAIN ── */
                .dash-main {
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 56px 40px;
                }

                /* ── WELCOME BANNER ── */
                .dash-welcome {
                    margin-bottom: 56px;
                    position: relative;
                }

                .dash-welcome-eyebrow {
                    font-size: 13px;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: #c8860a;
                    margin-bottom: 10px;
                    opacity: 0.85;
                }

                .dash-welcome-heading {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: clamp(32px, 5vw, 52px);
                    font-weight: 400;
                    line-height: 1.1;
                    color: #f0e6cc;
                    margin-bottom: 16px;
                }

                .dash-welcome-heading em {
                    font-style: italic;
                    color: #c8860a;
                }

                .dash-welcome-rule {
                    width: 80px;
                    height: 2px;
                    background: linear-gradient(90deg, #c8860a, transparent);
                    border: none;
                }

                /* ── SECTION HEADING ── */
                .dash-section-head {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 28px;
                }

                .dash-section-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: rgba(240, 230, 204, 0.5);
                }

                .dash-section-line {
                    flex: 1;
                    height: 1px;
                    background: linear-gradient(90deg, rgba(200, 134, 10, 0.25), transparent);
                }

                /* ── ACTION GRID ── */
                .dash-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
                    gap: 20px;
                }

                .dash-card {
                    background: rgba(30, 20, 8, 0.7);
                    border: 1px solid rgba(200, 134, 10, 0.12);
                    border-radius: 3px;
                    padding: 28px 24px;
                    text-decoration: none;
                    color: inherit;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                    position: relative;
                    overflow: hidden;
                    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
                }

                .dash-card::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 2px;
                    background: var(--card-accent);
                    opacity: 0.6;
                    transition: opacity 0.2s ease;
                }

                .dash-card::after {
                    content: '';
                    position: absolute;
                    bottom: -30px; right: -30px;
                    width: 100px; height: 100px;
                    border-radius: 50%;
                    background: radial-gradient(circle, var(--card-accent), transparent 70%);
                    opacity: 0.07;
                    transition: opacity 0.2s ease, transform 0.3s ease;
                }

                .dash-card:hover {
                    transform: translateY(-3px);
                    border-color: rgba(200, 134, 10, 0.3);
                    box-shadow: 0 12px 40px rgba(0,0,0,0.4);
                }

                .dash-card:hover::before {
                    opacity: 1;
                }

                .dash-card:hover::after {
                    opacity: 0.14;
                    transform: scale(1.3);
                }

                .dash-card-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 2px;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.06);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .dash-card-icon svg {
                    width: 22px;
                    height: 22px;
                    color: var(--card-accent);
                }

                .dash-card-label {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 17px;
                    font-weight: 600;
                    color: #f0e6cc;
                    line-height: 1.2;
                }

                .dash-card-desc {
                    font-size: 14px;
                    color: rgba(240, 230, 204, 0.45);
                    font-style: italic;
                    line-height: 1.4;
                }

                .dash-card-arrow {
                    margin-top: auto;
                    font-size: 18px;
                    color: var(--card-accent);
                    opacity: 0.5;
                    transition: opacity 0.2s ease, transform 0.2s ease;
                    align-self: flex-end;
                }

                .dash-card:hover .dash-card-arrow {
                    opacity: 1;
                    transform: translateX(4px);
                }

                .dash-card-badge {
                    position: absolute;
                    top: 14px;
                    right: 14px;
                    font-size: 9px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                    background: rgba(200, 134, 10, 0.12);
                    border: 1px solid rgba(200, 134, 10, 0.25);
                    padding: 2px 7px;
                    border-radius: 20px;
                }

                .dash-card-disabled {
                    opacity: 0.35;
                    pointer-events: none;
                    cursor: not-allowed;
                    filter: grayscale(0.5);
                }

                /* ── FOOTER ── */
                .dash-footer {
                    margin-top: 72px;
                    padding-top: 24px;
                    border-top: 1px solid rgba(200, 134, 10, 0.1);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    opacity: 0.4;
                }

                .dash-footer-line {
                    flex: 1;
                    height: 1px;
                    background: rgba(200, 134, 10, 0.2);
                }

                .dash-footer-text {
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                }

                @media (max-width: 640px) {
                    .dash-header { padding: 16px 20px; }
                    .dash-main { padding: 36px 20px; }
                    .dash-header-tagline { display: none; }
                    .dash-grid { grid-template-columns: 1fr 1fr; }
                }

                @media (max-width: 400px) {
                    .dash-grid { grid-template-columns: 1fr; }
                }
            `}</style>

            <div className="dash-root">
                {/* Header */}
                <header className="dash-header">
                    <div className="dash-header-brand">
                        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="4" y="6" width="6" height="20" rx="1"/>
                            <rect x="13" y="6" width="6" height="20" rx="1"/>
                            <rect x="22" y="6" width="6" height="20" rx="1"/>
                            <line x1="3" y1="26" x2="29" y2="26"/>
                            <path d="M13 6 Q16 3 19 6" fill="none"/>
                        </svg>
                        <div>
                            <div className="dash-header-name">Bibliotheca</div>
                            <div className="dash-header-tagline">Library Management System</div>
                        </div>
                    </div>

                    <div className="dash-header-right">
                        <div className="dash-user-chip">
                            <div className="dash-user-avatar">
                                {user?.username?.[0]?.toUpperCase() ?? '?'}
                            </div>
                            <div className="dash-user-info">
                                <div className="dash-user-name">{user?.username}</div>
                                <div className="dash-user-role">{user?.role}</div>
                            </div>
                        </div>

                        <button className="dash-logout-btn" onClick={logout}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                                <polyline points="16 17 21 12 16 7"/>
                                <line x1="21" y1="12" x2="9" y2="12"/>
                            </svg>
                            Logout
                        </button>
                    </div>
                </header>

                {/* Main */}
                <main className="dash-main">
                    {/* Welcome */}
                    <div className="dash-welcome">
                        <p className="dash-welcome-eyebrow">Good day, {user?.role}</p>
                        <h1 className="dash-welcome-heading">
                            Welcome back,<br /><em>{user?.username}</em>
                        </h1>
                        <hr className="dash-welcome-rule" />
                    </div>

                    {/* Quick Actions */}
                    <div className="dash-section-head">
                        <span className="dash-section-title">Quick Actions</span>
                        <div className="dash-section-line" />
                    </div>

                    <div className="dash-grid">
                        {quickActions.map((action) => {
                            const locked = action.adminOnly && !isAdmin;
                            return (
                                <Link
                                    key={action.to}
                                    to={locked ? '#' : action.to}
                                    className={`dash-card${locked ? ' dash-card-disabled' : ''}`}
                                    style={{ '--card-accent': action.accent }}
                                    aria-disabled={locked}
                                    tabIndex={locked ? -1 : 0}
                                >
                                    {action.adminOnly && (
                                        <span className="dash-card-badge">Admin</span>
                                    )}
                                    <div className="dash-card-icon">{action.icon}</div>
                                    <div>
                                        <div className="dash-card-label">{action.label}</div>
                                        <div className="dash-card-desc">{action.description}</div>
                                    </div>
                                    <span className="dash-card-arrow">→</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Footer rule */}
                    <div className="dash-footer">
                        <div className="dash-footer-line" />
                        <span className="dash-footer-text">✦ Bibliotheca ✦</span>
                        <div className="dash-footer-line" />
                    </div>
                </main>
            </div>
        </>
    );
};

export default Dashboard;