import { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const Transactions = () => {
    const [issueData, setIssueData] = useState({ book_id: '', member_id: '', due_date: '' });
    const [returnData, setReturnData] = useState({ loan_id: '' });
    const [issueLoading, setIssueLoading] = useState(false);
    const [returnLoading, setReturnLoading] = useState(false);

    const handleIssueChange = (e) => setIssueData({ ...issueData, [e.target.name]: e.target.value });
    const handleReturnChange = (e) => setReturnData({ ...returnData, [e.target.name]: e.target.value });

    const handleIssueSubmit = async (e) => {
        e.preventDefault();
        setIssueLoading(true);
        try {
            await API.post('/loans/issue', issueData);
            alert('Book issued successfully');
            setIssueData({ book_id: '', member_id: '', due_date: '' });
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to issue book');
        } finally {
            setIssueLoading(false);
        }
    };

    const handleReturnSubmit = async (e) => {
        e.preventDefault();
        setReturnLoading(true);
        try {
            const { data } = await API.post('/loans/return', returnData);
            alert(`Book returned successfully. Fine: $${data.fine_amount}`);
            setReturnData({ loan_id: '' });
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to return book');
        } finally {
            setReturnLoading(false);
        }
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                .tx-root {
                    min-height: 100vh;
                    background-color: #1a1208;
                    background-image:
                        radial-gradient(ellipse at 20% 60%, rgba(26, 74, 107, 0.16) 0%, transparent 55%),
                        radial-gradient(ellipse at 80% 15%, rgba(139, 69, 19, 0.12) 0%, transparent 50%);
                    font-family: 'EB Garamond', Georgia, serif;
                    color: #f0e6cc;
                }

                /* HEADER */
                .tx-header {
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

                .tx-back-link {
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
                .tx-back-link:hover { color: #c8860a; }
                .tx-back-link svg { width: 14px; height: 14px; }

                .tx-header-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 18px;
                    font-weight: 600;
                    letter-spacing: 0.06em;
                    color: #f0e6cc;
                }

                .tx-header-sub {
                    font-size: 12px;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: #c8860a;
                    opacity: 0.75;
                    text-align: right;
                }

                /* MAIN */
                .tx-main {
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 48px 40px;
                }

                /* PAGE HEADING */
                .tx-heading-wrap { margin-bottom: 48px; }
                .tx-eyebrow {
                    font-size: 12px;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: #c8860a;
                    opacity: 0.8;
                    margin-bottom: 8px;
                }
                .tx-heading {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: clamp(28px, 4vw, 42px);
                    font-weight: 400;
                    color: #f0e6cc;
                    line-height: 1.1;
                    margin-bottom: 14px;
                }
                .tx-heading em { font-style: italic; color: #c8860a; }
                .tx-rule {
                    width: 60px; height: 2px;
                    background: linear-gradient(90deg, #c8860a, transparent);
                    border: none;
                }

                /* TWO COLUMN LAYOUT */
                .tx-panels {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 28px;
                }

                /* PANEL */
                .tx-panel {
                    background: rgba(30, 20, 8, 0.7);
                    border: 1px solid rgba(200, 134, 10, 0.12);
                    border-radius: 3px;
                    overflow: hidden;
                }

                .tx-panel-issue { border-top: 2px solid rgba(26, 74, 107, 0.8); }
                .tx-panel-return { border-top: 2px solid rgba(139, 60, 20, 0.8); }

                .tx-panel-head {
                    padding: 22px 28px 16px;
                    border-bottom: 1px solid rgba(200, 134, 10, 0.1);
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }

                .tx-panel-icon {
                    width: 38px; height: 38px;
                    border-radius: 2px;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.06);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .tx-panel-icon svg { width: 18px; height: 18px; }
                .tx-panel-issue .tx-panel-icon svg { color: #6a9fbf; }
                .tx-panel-return .tx-panel-icon svg { color: #bf7a4a; }

                .tx-panel-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 17px;
                    font-weight: 600;
                    color: #f0e6cc;
                }
                .tx-panel-subtitle {
                    font-size: 13px;
                    color: rgba(240, 230, 204, 0.4);
                    font-style: italic;
                    margin-top: 2px;
                }

                .tx-panel-body { padding: 28px; }

                /* SECTION LABEL */
                .tx-section-head {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 24px;
                }
                .tx-section-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: rgba(240, 230, 204, 0.4);
                    white-space: nowrap;
                }
                .tx-section-line { flex: 1; height: 1px; background: rgba(200, 134, 10, 0.15); }

                /* FIELDS */
                .tx-field { display: flex; flex-direction: column; gap: 7px; margin-bottom: 18px; }

                .tx-label {
                    font-size: 11px;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: rgba(200, 134, 10, 0.7);
                }

                .tx-input {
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
                .tx-input::placeholder { color: rgba(240, 230, 204, 0.25); font-style: italic; }
                .tx-input[type="date"]::-webkit-calendar-picker-indicator {
                    filter: invert(0.6) sepia(1) saturate(2) hue-rotate(10deg);
                    cursor: pointer;
                }

                .tx-input-issue:focus {
                    border-color: rgba(26, 74, 107, 0.7);
                    box-shadow: 0 0 0 3px rgba(26, 74, 107, 0.1);
                }
                .tx-input-return:focus {
                    border-color: rgba(139, 60, 20, 0.7);
                    box-shadow: 0 0 0 3px rgba(139, 60, 20, 0.1);
                }

                /* DIVIDER */
                .tx-divider {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin: 22px 0;
                }
                .tx-divider-line { flex: 1; height: 1px; background: rgba(200, 134, 10, 0.1); }
                .tx-divider-text {
                    font-size: 10px;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: rgba(200, 134, 10, 0.35);
                }

                /* BUTTONS */
                .tx-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    width: 100%;
                    padding: 12px 24px;
                    border-radius: 2px;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    border: 1px solid;
                    margin-top: 4px;
                }
                .tx-btn svg { width: 14px; height: 14px; flex-shrink: 0; }
                .tx-btn:disabled { opacity: 0.5; cursor: not-allowed; }

                .tx-btn-issue {
                    background: rgba(26, 74, 107, 0.18);
                    border-color: rgba(26, 74, 107, 0.5);
                    color: #8abcdc;
                }
                .tx-btn-issue:hover:not(:disabled) {
                    background: rgba(26, 74, 107, 0.32);
                    border-color: rgba(26, 74, 107, 0.85);
                    color: #aad4f0;
                    box-shadow: 0 4px 20px rgba(26, 74, 107, 0.2);
                }

                .tx-btn-return {
                    background: rgba(139, 60, 20, 0.18);
                    border-color: rgba(139, 60, 20, 0.5);
                    color: #dc9a6a;
                }
                .tx-btn-return:hover:not(:disabled) {
                    background: rgba(139, 60, 20, 0.32);
                    border-color: rgba(139, 60, 20, 0.85);
                    color: #f0b888;
                    box-shadow: 0 4px 20px rgba(139, 60, 20, 0.2);
                }

                /* INFO BOX */
                .tx-info-box {
                    background: rgba(200, 134, 10, 0.06);
                    border: 1px solid rgba(200, 134, 10, 0.15);
                    border-radius: 2px;
                    padding: 14px 16px;
                    font-size: 13px;
                    color: rgba(240, 230, 204, 0.5);
                    font-style: italic;
                    line-height: 1.5;
                    margin-bottom: 22px;
                }
                .tx-info-box strong {
                    color: rgba(200, 134, 10, 0.8);
                    font-style: normal;
                    font-weight: 500;
                }

                /* FOOTER */
                .tx-footer {
                    margin-top: 64px;
                    padding-top: 24px;
                    border-top: 1px solid rgba(200, 134, 10, 0.1);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    opacity: 0.35;
                }
                .tx-footer-line { flex: 1; height: 1px; background: rgba(200, 134, 10, 0.2); }
                .tx-footer-text {
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                }

                @media (max-width: 768px) {
                    .tx-header { padding: 16px 20px; }
                    .tx-main { padding: 32px 20px; }
                    .tx-panels { grid-template-columns: 1fr; }
                }
            `}</style>

            <div className="tx-root">
                <header className="tx-header">
                    <Link to="/" className="tx-back-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="15 18 9 12 15 6"/>
                        </svg>
                        Dashboard
                    </Link>
                    <div style={{ textAlign: 'right' }}>
                        <div className="tx-header-title">Bibliotheca</div>
                        <div className="tx-header-sub">Loans & Transactions</div>
                    </div>
                </header>

                <main className="tx-main">
                    <div className="tx-heading-wrap">
                        <p className="tx-eyebrow">Circulation Desk</p>
                        <h1 className="tx-heading">Loans &amp; <em>Transactions</em></h1>
                        <hr className="tx-rule" />
                    </div>

                    <div className="tx-panels">
                        {/* Issue Book */}
                        <div className="tx-panel tx-panel-issue">
                            <div className="tx-panel-head">
                                <div className="tx-panel-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                                        <polyline points="16 8 21 3"/>
                                        <polyline points="21 3 21 7"/>
                                        <polyline points="21 3 17 3"/>
                                    </svg>
                                </div>
                                <div>
                                    <div className="tx-panel-title">Issue Book</div>
                                    <div className="tx-panel-subtitle">Lend a volume to a member</div>
                                </div>
                            </div>
                            <div className="tx-panel-body">
                                <div className="tx-info-box">
                                    Enter the <strong>Book ID</strong> from the catalogue and the <strong>Member ID</strong> from the registry below.
                                </div>
                                <form onSubmit={handleIssueSubmit}>
                                    <div className="tx-field">
                                        <label className="tx-label">Book ID</label>
                                        <input className="tx-input tx-input-issue" name="book_id" type="number" placeholder="e.g. 42" value={issueData.book_id} onChange={handleIssueChange} required />
                                    </div>
                                    <div className="tx-field">
                                        <label className="tx-label">Member ID</label>
                                        <input className="tx-input tx-input-issue" name="member_id" type="number" placeholder="e.g. 7" value={issueData.member_id} onChange={handleIssueChange} required />
                                    </div>
                                    <div className="tx-divider">
                                        <div className="tx-divider-line" />
                                        <span className="tx-divider-text">Due Date</span>
                                        <div className="tx-divider-line" />
                                    </div>
                                    <div className="tx-field">
                                        <label className="tx-label">Return By</label>
                                        <input className="tx-input tx-input-issue" name="due_date" type="date" value={issueData.due_date} onChange={handleIssueChange} required />
                                    </div>
                                    <button type="submit" className="tx-btn tx-btn-issue" disabled={issueLoading}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="17 1 21 5 17 9"/>
                                            <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                                        </svg>
                                        {issueLoading ? 'Processing…' : 'Issue Book'}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Return Book */}
                        <div className="tx-panel tx-panel-return">
                            <div className="tx-panel-head">
                                <div className="tx-panel-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                                        <polyline points="8 16 3 21"/>
                                        <polyline points="3 21 3 17"/>
                                        <polyline points="3 21 7 21"/>
                                    </svg>
                                </div>
                                <div>
                                    <div className="tx-panel-title">Return Book</div>
                                    <div className="tx-panel-subtitle">Process an incoming return</div>
                                </div>
                            </div>
                            <div className="tx-panel-body">
                                <div className="tx-info-box">
                                    Enter the <strong>Loan ID</strong> associated with the borrowing record. Any applicable fine will be calculated automatically.
                                </div>
                                <form onSubmit={handleReturnSubmit}>
                                    <div className="tx-field">
                                        <label className="tx-label">Loan ID</label>
                                        <input className="tx-input tx-input-return" name="loan_id" type="number" placeholder="e.g. 128" value={returnData.loan_id} onChange={handleReturnChange} required />
                                    </div>
                                    <div className="tx-divider">
                                        <div className="tx-divider-line" />
                                        <span className="tx-divider-text">Fine Calculation</span>
                                        <div className="tx-divider-line" />
                                    </div>
                                    <div className="tx-info-box" style={{ marginBottom: 22 }}>
                                        Fines are computed at the time of return based on the due date on record.
                                    </div>
                                    <button type="submit" className="tx-btn tx-btn-return" disabled={returnLoading}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="7 23 3 19 7 15"/>
                                            <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                                        </svg>
                                        {returnLoading ? 'Processing…' : 'Process Return'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="tx-footer">
                        <div className="tx-footer-line" />
                        <span className="tx-footer-text">✦ Bibliotheca ✦</span>
                        <div className="tx-footer-line" />
                    </div>
                </main>
            </div>
        </>
    );
};

export default Transactions;