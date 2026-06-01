import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useLocation, Link } from 'react-router-dom';

const Books = () => {
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [authors, setAuthors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const location = useLocation();

    const [formData, setFormData] = useState({
        title: '',
        isbn: '',
        category_id: '',
        author_name: '',
        publication_year: '',
        total_copies: ''
    });

    const [formOpen, setFormOpen] = useState(false);

    const fetchData = async () => {
        try {
            const [booksRes, catsRes, authsRes] = await Promise.all([
                API.get('/books'),
                isAdmin ? API.get('/books/categories') : Promise.resolve({ data: [] }),
                isAdmin ? API.get('/books/authors') : Promise.resolve({ data: [] })
            ]);
            setBooks(booksRes.data);
            setCategories(catsRes.data);
            setAuthors(authsRes.data);
        } catch (err) {
            setError('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [isAdmin]);

    useEffect(() => {
        if (location.pathname === '/books/add' && isAdmin) {
            setFormOpen(true);
        }
    }, [location.pathname, isAdmin]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/books', formData);
            alert('Book added successfully');
            setFormData({ title: '', isbn: '', category_id: '', author_name: '', publication_year: '', total_copies: '' });


            setFormOpen(false);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to add book');
        }
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

                *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                .books-root {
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
                .books-header {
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

                .books-header-brand {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }

                .books-header-brand svg {
                    width: 32px;
                    height: 32px;
                    color: #c8860a;
                    flex-shrink: 0;
                }

                .books-header-name {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 18px;
                    font-weight: 600;
                    letter-spacing: 0.08em;
                    color: #f0e6cc;
                    line-height: 1.1;
                }

                .books-header-tagline {
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                    opacity: 0.8;
                }

                .books-back-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    text-decoration: none;
                    color: rgba(240, 230, 204, 0.55);
                    font-size: 13px;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    border: 1px solid rgba(200, 134, 10, 0.2);
                    padding: 7px 14px;
                    border-radius: 2px;
                    transition: all 0.2s ease;
                    font-family: 'Playfair Display', Georgia, serif;
                }

                .books-back-btn:hover {
                    color: #c8860a;
                    border-color: rgba(200, 134, 10, 0.5);
                    background: rgba(200, 134, 10, 0.07);
                }

                /* ── MAIN ── */
                .books-main {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 56px 40px;
                }

                /* ── PAGE HEADING ── */
                .books-page-eyebrow {
                    font-size: 13px;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: #c8860a;
                    margin-bottom: 10px;
                    opacity: 0.85;
                }

                .books-page-heading {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: clamp(28px, 4vw, 44px);
                    font-weight: 400;
                    line-height: 1.1;
                    color: #f0e6cc;
                    margin-bottom: 16px;
                }

                .books-page-heading em {
                    font-style: italic;
                    color: #c8860a;
                }

                .books-page-rule {
                    width: 80px;
                    height: 2px;
                    background: linear-gradient(90deg, #c8860a, transparent);
                    border: none;
                    margin-bottom: 48px;
                }

                /* ── SECTION HEADING ── */
                .books-section-head {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 24px;
                }

                .books-section-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: rgba(240, 230, 204, 0.5);
                    white-space: nowrap;
                }

                .books-section-line {
                    flex: 1;
                    height: 1px;
                    background: linear-gradient(90deg, rgba(200, 134, 10, 0.25), transparent);
                }

                /* ── ADD BOOK FORM ── */
                .books-form-toggle {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: transparent;
                    border: 1px solid rgba(200, 134, 10, 0.3);
                    border-radius: 2px;
                    color: #c8860a;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    cursor: pointer;
                    padding: 8px 18px;
                    transition: all 0.2s ease;
                    margin-bottom: 32px;
                }

                .books-form-toggle:hover {
                    background: rgba(200, 134, 10, 0.1);
                    border-color: rgba(200, 134, 10, 0.6);
                }

                .books-form-toggle svg {
                    width: 14px;
                    height: 14px;
                    transition: transform 0.3s ease;
                }

                .books-form-toggle svg.open {
                    transform: rotate(45deg);
                }

                .books-form-panel {
                    background: rgba(20, 13, 4, 0.8);
                    border: 1px solid rgba(200, 134, 10, 0.18);
                    border-radius: 3px;
                    padding: 36px 32px;
                    margin-bottom: 48px;
                    position: relative;
                    overflow: hidden;
                }

                .books-form-panel::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 2px;
                    background: linear-gradient(90deg, #c8860a, #8b4513, transparent);
                    opacity: 0.7;
                }

                .books-form-panel h3 {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 22px;
                    font-weight: 400;
                    color: #f0e6cc;
                    margin-bottom: 28px;
                }

                .books-form-panel h3 em {
                    font-style: italic;
                    color: #c8860a;
                }

                .books-form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 16px 24px;
                }

                .books-form-field {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }

                .books-form-field.full {
                    grid-column: 1 / -1;
                }

                .books-form-label {
                    font-size: 11px;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: rgba(200, 134, 10, 0.7);
                }

                .books-form-input {
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(200, 134, 10, 0.2);
                    border-radius: 2px;
                    padding: 10px 14px;
                    color: #f0e6cc;
                    font-family: 'EB Garamond', Georgia, serif;
                    font-size: 15px;
                    outline: none;
                    transition: border-color 0.2s ease, background 0.2s ease;
                    width: 100%;
                }

                .books-form-input::placeholder {
                    color: rgba(240, 230, 204, 0.2);
                    font-style: italic;
                }

                .books-form-input:focus {
                    border-color: rgba(200, 134, 10, 0.55);
                    background: rgba(200, 134, 10, 0.06);
                }

                .books-form-actions {
                    display: flex;
                    gap: 14px;
                    margin-top: 28px;
                    padding-top: 24px;
                    border-top: 1px solid rgba(200, 134, 10, 0.1);
                }

                .books-btn-primary {
                    padding: 10px 28px;
                    background: linear-gradient(135deg, #8b4513, #c8860a);
                    border: none;
                    border-radius: 2px;
                    color: #fdf6e3;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: opacity 0.2s ease, transform 0.15s ease;
                }

                .books-btn-primary:hover {
                    opacity: 0.88;
                    transform: translateY(-1px);
                }

                .books-btn-secondary {
                    padding: 10px 20px;
                    background: transparent;
                    border: 1px solid rgba(240, 230, 204, 0.15);
                    border-radius: 2px;
                    color: rgba(240, 230, 204, 0.45);
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 13px;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .books-btn-secondary:hover {
                    border-color: rgba(240, 230, 204, 0.3);
                    color: rgba(240, 230, 204, 0.7);
                }

                /* ── ERROR ── */
                .books-error {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 18px;
                    background: rgba(180, 50, 30, 0.12);
                    border: 1px solid rgba(180, 50, 30, 0.3);
                    border-radius: 2px;
                    color: #e08060;
                    font-size: 14px;
                    margin-bottom: 28px;
                }

                /* ── TABLE ── */
                .books-table-wrap {
                    overflow-x: auto;
                    border: 1px solid rgba(200, 134, 10, 0.12);
                    border-radius: 3px;
                }

                .books-table {
                    width: 100%;
                    border-collapse: collapse;
                }

                .books-table thead {
                    background: rgba(15, 10, 4, 0.7);
                    border-bottom: 1px solid rgba(200, 134, 10, 0.2);
                }

                .books-table thead th {
                    padding: 14px 18px;
                    text-align: left;
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: rgba(200, 134, 10, 0.65);
                    white-space: nowrap;
                }

                .books-table tbody tr {
                    border-bottom: 1px solid rgba(200, 134, 10, 0.07);
                    transition: background 0.15s ease;
                }

                .books-table tbody tr:last-child {
                    border-bottom: none;
                }

                .books-table tbody tr:hover {
                    background: rgba(200, 134, 10, 0.05);
                }

                .books-table tbody td {
                    padding: 14px 18px;
                    font-size: 15px;
                    color: rgba(240, 230, 204, 0.8);
                    vertical-align: middle;
                }

                .books-table tbody td:first-child {
                    font-size: 12px;
                    color: rgba(200, 134, 10, 0.5);
                    letter-spacing: 0.05em;
                    font-family: 'Playfair Display', Georgia, serif;
                }

                .books-title-cell {
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 16px !important;
                    font-weight: 600;
                    color: #f0e6cc !important;
                    line-height: 1.3;
                }

                .books-author-cell {
                    font-style: italic;
                    color: rgba(240, 230, 204, 0.6) !important;
                }

                .books-avail-cell {
                    white-space: nowrap;
                }

                .books-avail-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 14px;
                    font-family: 'Playfair Display', Georgia, serif;
                }

                .books-avail-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .books-avail-dot.available {
                    background: #5a9a5a;
                    box-shadow: 0 0 6px rgba(90, 154, 90, 0.5);
                }

                .books-avail-dot.limited {
                    background: #c8860a;
                    box-shadow: 0 0 6px rgba(200, 134, 10, 0.5);
                }

                .books-avail-dot.unavailable {
                    background: #8b3a2a;
                    box-shadow: 0 0 6px rgba(139, 58, 42, 0.5);
                }

                /* ── LOADING ── */
                .books-loading {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    padding: 80px 40px;
                    color: rgba(200, 134, 10, 0.6);
                    font-family: 'Playfair Display', Georgia, serif;
                    font-size: 15px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                }

                /* ── EMPTY ── */
                .books-empty {
                    padding: 64px 40px;
                    text-align: center;
                    color: rgba(240, 230, 204, 0.3);
                    font-style: italic;
                    font-size: 18px;
                }

                /* ── FOOTER ── */
                .books-footer {
                    margin-top: 72px;
                    padding-top: 24px;
                    border-top: 1px solid rgba(200, 134, 10, 0.1);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    opacity: 0.4;
                }

                .books-footer-line {
                    flex: 1;
                    height: 1px;
                    background: rgba(200, 134, 10, 0.2);
                }

                .books-footer-text {
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #c8860a;
                }

                @media (max-width: 640px) {
                    .books-header { padding: 16px 20px; }
                    .books-header-tagline { display: none; }
                    .books-main { padding: 36px 20px; }
                    .books-form-grid { grid-template-columns: 1fr; }
                    .books-form-field.full { grid-column: 1; }
                }
            `}</style>

            <div className="books-root">
                {/* Header */}
                <header className="books-header">
                    <div className="books-header-brand">
                        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="4" y="6" width="6" height="20" rx="1"/>
                            <rect x="13" y="6" width="6" height="20" rx="1"/>
                            <rect x="22" y="6" width="6" height="20" rx="1"/>
                            <line x1="3" y1="26" x2="29" y2="26"/>
                            <path d="M13 6 Q16 3 19 6" fill="none"/>
                        </svg>
                        <div>
                            <div className="books-header-name">Bibliotheca</div>
                            <div className="books-header-tagline">Library Management System</div>
                        </div>
                    </div>

                    <Link to="/" className="books-back-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="15 18 9 12 15 6"/>
                        </svg>
                        Dashboard
                    </Link>
                </header>

                {/* Main */}
                <main className="books-main">
                    {/* Page heading */}
                    <p className="books-page-eyebrow">Collection</p>
                    <h1 className="books-page-heading">Books <em>Catalogue</em></h1>
                    <hr className="books-page-rule" />

                    {/* Error */}
                    {error && (
                        <div className="books-error">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                            </svg>
                            {error}
                        </div>
                    )}

                    {/* Add Book */}
                    {isAdmin && (
                        <>
                            <button
                                className="books-form-toggle"
                                onClick={() => setFormOpen(o => !o)}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={formOpen ? 'open' : ''}>
                                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                                </svg>
                                {formOpen ? 'Close Form' : 'Add New Book'}
                            </button>

                            {formOpen && (
                                <div className="books-form-panel">
                                    <h3>Register a <em>New Title</em></h3>
                                    <div className="books-form-grid">
                                        <div className="books-form-field full">
                                            <label className="books-form-label">Title</label>
                                            <input className="books-form-input" name="title" placeholder="Full book title" value={formData.title} onChange={handleChange} required />
                                        </div>
                                        <div className="books-form-field">
                                            <label className="books-form-label">ISBN</label>
                                            <input className="books-form-input" name="isbn" placeholder="978-x-xx-xxxxxx-x" value={formData.isbn} onChange={handleChange} required />
                                        </div>
                                        <div className="books-form-field">
                                            <label className="books-form-label">Publication Year</label>
                                            <input className="books-form-input" name="publication_year" placeholder="e.g. 2021" type="number" value={formData.publication_year} onChange={handleChange} required />
                                        </div>
                                        <div className="books-form-field">
                                            <label className="books-form-label">Category</label>
                                            <select className="books-form-input" name="category_id" value={formData.category_id} onChange={handleChange} required>
                                                <option value="" disabled>Select Category</option>
                                                {categories.map(cat => (
                                                    <option key={cat.CATEGORY_ID} value={cat.CATEGORY_ID}>{cat.NAME}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="books-form-field">
                                            <label className="books-form-label">Author Name</label>
                                            <textarea 
                                                className="books-form-input" 
                                                name="author_name" 
                                                placeholder="Enter author full name" 
                                                value={formData.author_name} 
                                                onChange={handleChange} 
                                                required 
                                                style={{ minHeight: '80px', resize: 'vertical' }}
                                            />
                                        </div>
                                        <div className="books-form-field full">
                                            <label className="books-form-label">Total Copies</label>
                                            <input className="books-form-input" name="total_copies" placeholder="Number of copies in the library" type="number" value={formData.total_copies} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div className="books-form-actions">
                                        <button className="books-btn-primary" onClick={handleSubmit}>Add to Catalogue</button>
                                        <button className="books-btn-secondary" onClick={() => setFormOpen(false)}>Cancel</button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* Table */}
                    <div className="books-section-head">
                        <span className="books-section-title">All Titles</span>
                        <div className="books-section-line" />
                        <span className="books-section-title">{books.length} books</span>
                    </div>

                    {loading ? (
                        <div className="books-loading">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                            </svg>
                            Loading catalogue…
                        </div>
                    ) : books.length === 0 ? (
                        <div className="books-empty">The catalogue is empty.</div>
                    ) : (
                        <div className="books-table-wrap">
                            <table className="books-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Title</th>
                                        <th>ISBN</th>
                                        <th>Category</th>
                                        <th>Author</th>
                                        <th>Year</th>
                                        <th>Availability</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {books.map(book => {
                                        const avail = book.AVAILABLE_COPIES;
                                        const total = book.TOTAL_COPIES;
                                        const ratio = total > 0 ? avail / total : 0;
                                        const dotClass = ratio === 0 ? 'unavailable' : ratio <= 0.3 ? 'limited' : 'available';
                                        return (
                                            <tr key={book.BOOK_ID}>
                                                <td>#{book.BOOK_ID}</td>
                                                <td className="books-title-cell">{book.TITLE}</td>
                                                <td>{book.ISBN}</td>
                                                <td>{book.CATEGORY}</td>
                                                <td className="books-author-cell">{book.AUTHOR}</td>
                                                <td>{book.PUBLICATION_YEAR}</td>
                                                <td className="books-avail-cell">
                                                    <span className="books-avail-badge">
                                                        <span className={`books-avail-dot ${dotClass}`} />
                                                        {avail} / {total}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="books-footer">
                        <div className="books-footer-line" />
                        <span className="books-footer-text">✦ Bibliotheca ✦</span>
                        <div className="books-footer-line" />
                    </div>
                </main>
            </div>
        </>
    );
};

export default Books;
